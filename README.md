# Owen's Car Designer

Design a car in 3D, then drive it in BeamNG.drive.

Pick one of 54 body styles and over 600 ready-made versions, change its size, paint, trim, wheels, engine and suspension, and press **Send to BeamNG**. You get a zip that BeamNG.drive loads as a new vehicle.

The **Crazy** tab switches on crazy mode: bend or stretch the body, drive on donuts, paint it like a cow, stick on googly eyes, make it out of jelly, steer backwards. All of it is exported too. Crazy cars with the boost switched on also get two keys in the game, Y for rocket boost and U for jump.

## Trailers

**Trim, Towing** has a **Trailer hitch** switch for every car. It is off until you want it. The **Trailers** shelf in the **Body** tab has 17 trailers, from a teardrop camper to a boat trailer and a 10.8 m box. Every hitch and every trailer use the same ball and height, so any car can pull any trailer.

To tow in the game, load the car, add the trailer with **Spawn New**, back up until the ball is under the coupler and press L. L also lets go. Big-rig semi trailers need a fifth-wheel truck, which the app does not make.

The picture button changes where the car is parked: warehouse, sunset square, desert dawn or studio. On a slow PC the app switches to simple graphics by itself; the setting is under **Garage, About**. The surroundings are CC0 panoramas from Poly Haven, packed by `@pmndrs/assets`.

## Install an exported car

1. Open the BeamNG launcher, choose **Manage User Folder**, then **Open in Explorer**.
2. Put the zip in the `mods` folder, without unzipping it.
3. Start the game and search for the car's name under **Vehicles**.

If a car misbehaves, press `~` in the game and look for red lines that mention `cardesigner_`.

## Windows app

Download [Owens-Car-Designer-Setup.exe](https://github.com/brianfietsam/OwensCarDesigner/releases/latest/download/Owens-Car-Designer-Setup.exe) and open it. Windows may say it protected your PC, because the installer has no paid certificate: choose **More info**, then **Run anyway**.

**Send to BeamNG** puts the car straight into the game's `mods` folder. The app finds that folder by itself, also when it was moved in the BeamNG launcher, and asks if it can't. It downloads new versions in the background and installs them when you close it, or right away if you press **Restart**.

If the app crashes it restarts itself and keeps your car. **Garage, About, Save problem report** writes one zip with the log, crash files, PC details and what Windows recorded about earlier crashes. Nothing is sent anywhere.

## One garage for everyone

Cars saved on any device show up in the **Garage** on every other one by themselves, so a car made on a phone is there in the Windows app. There is nothing to set up. Everyone who uses the app shares this one garage and can add, change and remove its cars.

Saving a second car under the same name makes them V1 and V2.

## Use it in a browser or on a phone

Open the site and press the install button at the top (Chrome or Edge, on Android or a PC). On an iPhone or iPad, use Share, then Add to Home Screen. The app then works without internet.

It updates itself: it looks for a new version when it starts, when you return to it and once an hour. A new version is used from the next start, or right away if you press **Restart**. **Garage, About** shows the version and has a **Check for updates** button.

## Develop

```
npm install
npm run dev          # local server
npm test             # geometry, export and soft-body checks
npm run build        # production build in dist/
npm run build:single # one self-contained HTML file in dist-single/
cd desktop && npm install && npm start # the Windows app, after npm run build
```

| Folder | What it does |
| --- | --- |
| `src/model` | Body styles, options, performance estimates, saved-car format |
| `src/geometry` | Builds the 3D car from a spec |
| `src/render` | Makes the preview look like a photo: surroundings, floor, paint, camera |
| `src/beamng` | Writes the mod: soft-body structure, powertrain, mesh, materials, zip. `trailer.ts` does trailers; `kit.ts` and `tables.ts` are shared |
| `src/ui` | 3D showroom and controls |
| `server` | The online garage that every copy of the app shares |
| `desktop` | The Windows app: finds BeamNG, writes the mod, updates itself |
| `pwa` | Offline copy and updates: the service worker and the build step that lists its files |
| `test/softbody.ts` | Small physics simulator that loads the exported file and checks the car stands, steers and survives a drop |
| `test/rolling.ts` | Builds the wheels ring by ring, rolls the car at 108 km/h and checks that they do not wobble. It can also tow a trailer |

Exported cars are self-contained and use none of BeamNG's own parts except its engine sounds. The simulator is a stand-in, not the game: handling still needs a check in BeamNG.drive itself.

## Online garage

`server/worker.mjs` is a Cloudflare Worker named `owens-car-garage`, with a D1 database of the same name bound as `DB` and the tables in `server/schema.sql`. Merging does not deploy it. After changing it, build it with `npm run -s garage:build` and upload the output to Cloudflare, before releasing an app that needs the change. Keep old apps working: installed ones update later.

To try it on your own computer, run `npm run garage`, then `VITE_GARAGE_URL=http://localhost:8787 npm run dev`. Use a second browser as the other device.

It stores the settings of saved cars and, for about an hour, how often each network address sent changes. Pictures are refused; each device draws its own. To undo vandalism, restore the D1 database to an earlier moment with Time Travel (7 days back on the free plan). Apps notice that and fetch everything again.

## Releases

There is one version, and it is live: merging to `main` runs the tests and publishes to https://brianfietsam.github.io/OwensCarDesigner/. The same merge builds the Windows installer, tests it on Windows and publishes it as a GitHub release, so raise the version in `package.json` with every change. Installed apps pick it up by themselves. To undo a release, revert its commit on `main`. The version and commit are shown in the app under Garage, About.

The old `/dev/` address sends people to the app (`public/dev`).
