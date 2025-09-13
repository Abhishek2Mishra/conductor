export async function fetchPendingApplications() {
  return Promise.resolve([
    {
      id: "a354-123-5346-45",
      submitted_by_username: "john_doe",
      submitted_at: "2025-09-10T14:35:00",
      application_status: "pending",
      processed_by_user_name: null,
      processed_at: null,
    },
    {
      id: "b234-456-7890-12",
      submitted_by_username: "alice",
      submitted_at: "2025-09-11T10:00:00",
      application_status: "pending",
      processed_by_user_name: null,
      processed_at: null,
    },
  ]);
}
