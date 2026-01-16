# Fix PowerShell Execution Policy Error

## Problem
PowerShell blocks npm and other scripts by default on Windows.

## Solution 1: Change Execution Policy (Recommended)

Open PowerShell as Administrator and run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then type `Y` to confirm.

This allows:
- Local scripts to run without signing
- Remote scripts from trusted sources to run

## Solution 2: Bypass for Current Session Only

If you don't want to change the policy permanently, run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

This only affects the current PowerShell session.

## Solution 3: Use Command Prompt Instead

Instead of PowerShell, use Command Prompt (cmd):
1. Press `Win + R`
2. Type `cmd` and press Enter
3. Navigate to your project folder
4. Run npm commands normally

## Solution 4: Use npm.cmd Explicitly

In PowerShell, you can use:

```powershell
npm.cmd install
npm.cmd run dev
```

## After Fixing

Once fixed, you can run:
```powershell
cd backend
npm install
npm run dev
```

---

**Note:** You don't need to run `npm init -y` because `package.json` is already created!




