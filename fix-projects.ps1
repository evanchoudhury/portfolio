# Fix line endings and published field in all project files
$projectFiles = Get-ChildItem -Path "content\projects\*.mdx" -File

foreach ($file in $projectFiles) {
    Write-Host "Fixing file: $($file.Name)"
    
    # Read the file content
    $content = Get-Content -Path $file.FullName -Raw
    
    # Fix the published field by replacing "true" (with any line ending) with true
    $content = $content -replace 'published:\s*"true"(\r\n|\r|\n)', 'published: true'
    $content = $content -replace 'published:\s*"true"\s*$', 'published: true'
    
    # Normalize line endings to LF
    $content = $content -replace '\r\n', "`n"
    $content = $content -replace '\r', "`n"
    
    # Write the file back with UTF-8 encoding and LF line endings
    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.UTF8Encoding]::new($false))
}

Write-Host "All files have been fixed!"
