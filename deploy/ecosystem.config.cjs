// pm2 process for macnestt.com. Lives at /home/deploy/apps/macnestt.com/ecosystem.config.cjs
// `current` is a symlink to the active release, swapped by deploy/activate.sh.
const APP_DIR = "/home/deploy/apps/macnestt.com";

module.exports = {
  apps: [
    {
      name: "macnestt",
      cwd: `${APP_DIR}/current`,
      script: "server.js",
      node_args: `--env-file=${APP_DIR}/shared/.env.production`,
      env: {
        NODE_ENV: "production",
        PORT: "3010",
        HOSTNAME: "127.0.0.1",
      },
      exec_mode: "fork",
      instances: 1,
      max_memory_restart: "700M",
      kill_timeout: 5000,
      restart_delay: 2000,
      exp_backoff_restart_delay: 200,
      time: true,
    },
  ],
};
