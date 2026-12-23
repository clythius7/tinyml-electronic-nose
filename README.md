# TinyML Electronic Nose

**Reconstructed simulation**

A three-channel sensor classification demo with an unknown class for out-of-range patterns.

The original prototype used ESP32 and Edge Impulse. The reconstruction uses fictional sensor readings and a nearest-centroid classifier in JavaScript. Device accuracy and the original embedded model remain unverified.

## Run the demo

Requires Node.js 24+ and Python 3 for the local demo server. From this repository, run:

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory demo
```

Open http://127.0.0.1:8000 or view the [portfolio demo](https://clythius7.github.io/projects/tinyml-electronic-nose/).

## Run the tests

```sh
node --test tests/*.test.mjs
```

See [project notes](docs/engineering.md) for the architecture and scope.
