import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

function getRandomInt(max: number) {
  return Math.floor(Math.random() * max);
}

app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel == process.env.CHANNEL_ID) {
        await say(`<@${event.user}>`)
    }
});

app.event('app_mention', async ({ event, say }) => {
    app.logger.info('Mentioned');
    if (event.channel == process.env.CHANNEL_ID) {
        await say(`Random number: ${getRandomInt(6)}`)
    }
});

// This will match any message that contains 👋
app.message(':wave:', async ({ message, say }) => {
    app.logger.info("Message")
});

(async () => {
    await app.start(process.env.PORT || 3000);

    app.logger.info('Bot is running!');
})();
