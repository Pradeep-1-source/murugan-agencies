import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let value = line.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

async function main() {
  const cwd = process.cwd();
  loadEnvFile(path.join(cwd, ".env.local"));
  loadEnvFile(path.join(cwd, ".env"));

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const adminEmail = (
    process.env.ADMIN_SETUP_EMAIL ||
    process.env.ADMIN_EMAIL ||
    ""
  )
    .trim()
    .toLowerCase();
  const adminPassword =
    process.env.ADMIN_SETUP_PASSWORD || process.env.ADMIN_PASSWORD || "";

  const missing = [];
  if (!supabaseUrl) missing.push("NEXT_PUBLIC_SUPABASE_URL");
  if (!anonKey) missing.push("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  if (!serviceRoleKey) missing.push("SUPABASE_SERVICE_ROLE_KEY");
  if (!adminEmail) missing.push("ADMIN_SETUP_EMAIL");
  if (!adminPassword) missing.push("ADMIN_SETUP_PASSWORD");

  if (missing.length > 0) {
    console.error(
      `Missing required environment variables: ${missing.join(", ")}`
    );
    console.error(
      "Set them in .env.local or pass ADMIN_SETUP_EMAIL / ADMIN_SETUP_PASSWORD in your shell before running."
    );
    process.exit(1);
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail)) {
    console.error(
      `Invalid admin email "${adminEmail}". Supabase Auth requires a full email domain (e.g. muruganadmin@muruganagencies.com).`
    );
    process.exit(1);
  }

  if (adminPassword.length < 8) {
    console.error("ADMIN_SETUP_PASSWORD must be at least 8 characters long.");
    process.exit(1);
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // 1. Find or create the Supabase Auth user
  const { data: listData, error: listError } =
    await adminClient.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (listError) {
    console.error("Failed to list Supabase Auth users:", listError.message);
    process.exit(1);
  }

  const existingUser = listData.users.find(
    (u) => (u.email || "").toLowerCase() === adminEmail
  );

  let userId = existingUser?.id;

  if (existingUser) {
    const { data: updated, error: updateError } =
      await adminClient.auth.admin.updateUserById(existingUser.id, {
        password: adminPassword,
        email_confirm: true,
        app_metadata: { ...(existingUser.app_metadata || {}), role: "admin" },
      });
    if (updateError || !updated.user) {
      console.error(
        "Failed to update existing admin user:",
        updateError?.message
      );
      process.exit(1);
    }
    userId = updated.user.id;
    console.log(`Updated existing Auth user: ${adminEmail} (${userId})`);
  } else {
    const { data: created, error: createError } =
      await adminClient.auth.admin.createUser({
        email: adminEmail,
        password: adminPassword,
        email_confirm: true,
        app_metadata: { role: "admin" },
      });
    if (createError || !created.user) {
      console.error("Failed to create Auth user:", createError?.message);
      process.exit(1);
    }
    userId = created.user.id;
    console.log(`Created new Auth user: ${adminEmail} (${userId})`);
  }

  // 2. Assign admin role in public.admin_users
  const { error: upsertError } = await adminClient
    .from("admin_users")
    .upsert(
      {
        id: userId,
        email: adminEmail,
        role: "admin",
      },
      { onConflict: "id" }
    );

  if (upsertError) {
    console.error(
      "Failed to upsert public.admin_users (have you run 001_initial_schema.sql?):",
      upsertError.message
    );
    process.exit(1);
  }
  console.log(`Assigned role='admin' in public.admin_users for ${adminEmail}`);

  // 3. Verify real Supabase signInWithPassword and RLS self-check
  const publicClient = createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: signInData, error: signInError } =
    await publicClient.auth.signInWithPassword({
      email: adminEmail,
      password: adminPassword,
    });

  if (signInError || !signInData.session || !signInData.user) {
    console.error(
      "Real signInWithPassword verification failed:",
      signInError?.message || "No session returned"
    );
    process.exit(1);
  }

  const rlsClient = createClient(supabaseUrl, anonKey, {
    global: {
      headers: { Authorization: `Bearer ${signInData.session.access_token}` },
    },
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: roleRow, error: roleError } = await rlsClient
    .from("admin_users")
    .select("id, email, role")
    .eq("id", signInData.user.id)
    .maybeSingle();

  if (roleError || roleRow?.role !== "admin") {
    console.error(
      "RLS admin role verification failed:",
      roleError?.message || "Missing admin_users row"
    );
    process.exit(1);
  }

  console.log("Verified real Supabase signInWithPassword + RLS admin check.");
}

main().catch((err) => {
  console.error("Admin setup script error:", err);
  process.exit(1);
});
