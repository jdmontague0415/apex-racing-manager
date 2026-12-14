# Racing model

The engine owns a serializable Game value. Its step accepts no UI objects or wall clock. Race distance in meters determines both order and rendering. Each circuit samples a closed spline into 1,024 evenly spaced locations. Direction changes determine speed limits and passing difficulty. Cars look ahead, brake, accelerate, draft and check for nearby vehicles before changing lateral offset. The renderer draws the scenery once per track and rotates cars along the interpolated path.

Regional uses the oval. Promotion introduces a new home track and revisits earlier courses on selected rounds. Race points follow 25/18/15/12/10/8/6/4/2/1. Ties favor lower grid index. First in points earns a title and eligibility. Promotion starts a fresh season. The last 100 finishes and previous final standings remain available.

The save adapter in src/save.ts handles serialization, validation, migrations, offline credit and backups. New storage implementations can supply StoragePort. For async cloud saves, queue snapshots outside the simulation, associate the slot with a user account and resolve conflicts before replacing state. A leaderboard can consume finish events separately. Local saves are editable and would need independent verification for competitive play.
