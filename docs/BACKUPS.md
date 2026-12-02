# Local backups

Backups in the current source use a chunked `.glassbackup` container. Each file is compressed and checksummed separately. Large document histories no longer have to fit in one JavaScript string. Creation and inspection keep one file in memory at a time; restoration stages incoming files and rollback copies on disk.

The updated application can read and restore both the original gzip/JSON backups and the new chunked backups. Earlier application builds cannot read the new format, so use an updated Glass build when restoring a newly created backup.

Restore validates all incoming paths, checksums and note documents before changing existing files. It makes a safety backup before applying the restore and rolls back replaced files if a write fails. Incomplete backup writes are removed without replacing previous backups.

The existing limits remain 35 MB per local file, 750 MB of total uncompressed content, and 100,000 files. A chunked archive may be up to 2 GB. A clear size error is reported if these limits are exceeded. Backup files include local notes, history and selected settings; account sessions and sharing credentials are excluded. Single-notebook exports include only that notebook's note-owned files and metadata.

Regression checks include legacy restore, corrupt/truncated archives, failed writes, failed restore rollback, notebook isolation, and a 414 MB synthetic history backed up and restored under a 128 MB JavaScript heap.
