//@name inlay_asset_name
//@display-name Inlay Asset Name
//@api 3.0
//@arg inlay_uuid string Inlay asset UUID

(async () => {
  const uuid = String(await Risuai.getArgument('inlay_uuid') ?? '').trim();

  if (!uuid) {
    console.log('Enter an inlay asset UUID in the plugin settings.');
    return;
  }

  const asset = await Risuai.readInlay(uuid);
  if (!asset) {
    console.log(`No inlay asset found for UUID: ${uuid}`);
    return;
  }

  console.log(`Inlay asset name: ${asset.name}`);
})();
