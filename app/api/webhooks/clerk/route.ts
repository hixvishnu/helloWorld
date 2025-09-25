import { Webhook } from 'svix';
import { headers } from 'next/headers';
import { WebhookEvent } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  // You can find this in the Clerk Dashboard -> Webhooks -> choose the webhook
  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    throw new Error('Please add WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local');
  }

  // Get the headers
  const headerPayload = await headers();
  const svix_id = headerPayload.get('svix-id');
  const svix_timestamp = headerPayload.get('svix-timestamp');
  const svix_signature = headerPayload.get('svix-signature');

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occured -- no svix headers', {
      status: 400,
    });
  }

  // Get the body
  const payload = await req.text();
  const body = JSON.parse(payload);

  // Create a new Svix instance with your secret.
  const wh = new Webhook(WEBHOOK_SECRET);

  let evt: WebhookEvent;

  // Verify the payload with the headers
  try {
    evt = wh.verify(payload, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return new Response('Error occured', {
      status: 400,
    });
  }

  // Get the ID and type
  const { id } = evt.data;
  const eventType = evt.type;

  // Handle the webhook
  switch (eventType) {
    case 'user.created':
      console.log(`User created: ${id}`);
      // You can add logic here to:
      // - Create user in your database
      // - Send welcome email
      // - Initialize user preferences
      // - Set up default data
      break;

    case 'user.updated':
      console.log(`User updated: ${id}`);
      // You can add logic here to:
      // - Update user data in your database
      // - Sync profile changes
      break;

    case 'user.deleted':
      console.log(`User deleted: ${id}`);
      // You can add logic here to:
      // - Delete user data from your database
      // - Clean up user files
      // - Cancel subscriptions
      break;

    case 'session.created':
      console.log(`Session created for user: ${evt.data.user_id}`);
      // You can add logic here to:
      // - Log user login
      // - Update last login timestamp
      break;

    case 'session.ended':
      console.log(`Session ended for user: ${evt.data.user_id}`);
      // You can add logic here to:
      // - Log user logout
      // - Clean up session data
      break;

    default:
      console.log(`Unhandled webhook event: ${eventType}`);
  }

  return NextResponse.json({ received: true });
}