import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});

function getRandomInt(max: number) {
  return Math.floor(Math.random() * max);
}

app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel == process.env.CHANNEL_ID) {
        await say(`Welcome: <@${event.user}>`)
    }
});

app.event('app_mention', async ({ event, say }) => {
    app.logger.info('Mentioned');
    if (event.channel == process.env.CHANNEL_ID) {
        await say('How can I help.')
    }
});

app.message(":wave:", async ({ message, say }) => {
    if (message.channel == process.env.CHANNEL_ID)
    {
        await say(`Greetings :wave:`)
    }
});

app.message("can I gamble?", async ({ message, say, client }) => {
    if (message.channel == process.env.CHANNEL_ID)
    {
        await say(`No :moyai:`)
        await client.reactions.add({
            name: "moyai",
            channel: process.env.CHANNEL_ID,
            timestamp: message.ts
        });
    }
});

app.message("I have the best luck", async ({ message, say}) => {
    await say({
        "blocks": [
            {
                "type": "card",
                "block_id": "expense-1",
                "title": {
                    "type": "mrkdwn",
                    "text": "Gambling Battle",
                    "verbatim": false
                },
                "body": {
                    "type": "mrkdwn",
                    "text": "Are you sure? You want to battle to check that theory?",
                    "verbatim": false
                },
                "actions": [
                    {
                        "type": "button",
                        "text": {
                            "type": "plain_text",
                            "text": "Yes",
                            "emoji": false
                        },
                        "style": "primary",
                        "action_id": "approve"
                    },
                    {
                        "type": "button",
                        "text": {
                            "type": "plain_text",
                            "text": "No",
                            "emoji": false
                        },
                        "style": "danger",
                        "action_id": "deny"
                    }
                ]
            }
        ]
    })
});

app.command("/roll", async ({ command, ack, respond }) => {
    await ack();

    await respond(`You rolled: ${getRandomInt(Number(command.text))}`)
});

app.action('approve', async ({ ack, respond}) => {
    await ack();

    await respond("I won.")
});

app.action('deny', async ({ ack, respond}) => {
    await ack();

    await respond("Looser.")
});

(async () => {
    await app.start(process.env.PORT || 3000);

    app.logger.info('Bot is running!');
})();
