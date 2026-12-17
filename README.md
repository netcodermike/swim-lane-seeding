# Swim Lane Seeding

Seed timed swimmers into heats with the quickest entries assigned to center lanes.

![Sample run from Swim Lane Seeding](docs/demo.webp)

## Run

Install Node.js 22 or newer. Run these commands from the repository root.

```sh
node app.mjs sample.json
```

Replace `sample.json` with a JSON file following the same structure. The app prints a JSON report to standard output.

Provide 2 to 10 lanes and distinct swimmer names with positive seed times in seconds. Heats are listed from fastest to slowest.

## Verify

Run `python check.py` with Python 3.11 or newer after the build step when applicable. The check verifies the bundled scenario and confirms that an invalid input returns an error.

## Report field `openLanes`

Lists unused lane numbers for each heat in ascending order, including partially filled heats. Input files can use UTF-8 with or without a byte order mark.
