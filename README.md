# Rander (Film Prop Tinder)

A lightweight swipe-style dating app UI for filming.
Runs entirely in the browser with no backend.

---

## 1. Start a Local Server

You must run the project from a local server so the phone can access it.

If Python is installed:

```
python3 -m http.server 8000 --bind 0.0.0.0
```

This starts the server on port **8000**.

---

## 2. Find Your Computer's IP Address

On Mac:

```
ipconfig getifaddr en0
```

Example output:

```
192.168.1.45
```

---

## 3. Open the App on iPhone

Make sure:

* the **computer and phone are on the same Wi-Fi network**

Then open Safari on the iPhone and go to:

```
http://YOUR_IP:8000
```

Example:

```
http://192.168.1.45:8000
```

---

## 4. Add to Home Screen (Recommended for Filming)

On the iPhone:

1. Open the app in **Safari**
2. Tap the **Share** button
3. Tap **Add to Home Screen**

The app will now launch **fullscreen like a real app**.

---

## Editing Profiles

Profiles are stored in:

```
profiles.json
```

Profile images must be placed in:

```
/images
```

The first photo listed in each profile will appear in the swipe card.
