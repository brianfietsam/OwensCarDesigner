# Owen's Car Designer

Design a car in 3D, then drive it in BeamNG.drive.

Pick one of 54 body styles and over 600 ready-made versions, change its size, paint, trim, wheels, engine and suspension, and press **Send to BeamNG**. You get a zip that BeamNG.drive loads as a new vehicle.

The **Crazy** tab switches on crazy mode: bend or stretch the body, drive on donuts, paint it like a cow, stick on googly eyes, make it out of jelly, steer backwards. All of it is exported too. Crazy cars with the boost switched on also get two keys in the game, Y for rocket boost and U for jump.

## Install an exported car

1. Open the BeamNG launcher, choose **Manage User Folder**, then **Open in Explorer**.
2. Put the zip in the `mods` folder, without unzipping it.
3. Start the game and search for the car's name under **Vehicles**.

If a car misbehaves, press `~` in the game and look for red lines that mention `cardesigner_`.

## Install the app

Open the site and press the install button at the top (Chrome or Edge, on Android or a PC). On an iPhone or iPad, use Share, then Add to Home Screen. The app then works without internet.

It updates itself: it looks for a new version when it starts, when you return to it and once an hour. A new version is used from the next start, or right away if you press **Restart**. **Garage, About** shows the version and has a **Check for updates** button.

## Develop

```
npm install
npm run dev          # local server
npm test             # geometry, export and soft-body checks
npm run build        # production build in dist/
npm run build:single # one self-contained HTML file in dist-single/
```

| Folder | What it does |
| --- | --- |
| `src/model` | Body styles, options, performance estimates, saved-car format |
| `src/geometry` | Builds the 3D car from a spec |
| `src/beamng` | Writes the mod: soft-body structure, powertrain, mesh, materials, zip |
| `src/ui` | 3D showroom and controls |
| `pwa` | Offline copy and updates: the service worker and the build step that lists its files |
| `test/softbody.ts` | Small physics simulator that loads the exported file and checks the car stands, steers and survives a drop |

Exported cars are self-contained and use none of BeamNG's own parts except its engine sounds. The simulator is a stand-in, not the game: handling still needs a check in BeamNG.drive itself.

## Releases

There is one version, and it is live: merging to `main` runs the tests and publishes to https://brianfietsam.github.io/OwensCarDesigner/. Installed apps pick it up by themselves. To undo a release, revert its commit on `main`. The version and commit are shown in the app under Garage, About.

The old `/dev/` address sends people to the app (`public/dev`).
