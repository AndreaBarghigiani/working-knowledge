`asdf` is a useful CLI tool that help you manage different versions of applications that run in your system. You can set versions for `global` and `local` envs via the `.tool-version` file.

## List installed version of a plugin
Let's say you want to know all the version available for the `nodejs` plugin, all you have to do is type:
```sh
asdf list nodejs
```

## Set version for current project
In order to set the version for the current project, once you're in the project folder you will type:
```sh
asdf local <plugin> <version>
```

Keeping the `nodejs` example, let's say I want to use the version `18.13.8` for a specific project. Once I made sure to have the version with the previous command, I can set it with:
```sh
asdf local nodejs 18.13.0
```