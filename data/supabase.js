import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://ycudoeolppofwvyjnkcv.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljdWRvZW9scHBvZnd2eWpua2N2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyMjUwNzksImV4cCI6MjExMTgwMTA3OX0.mK9_Lrg6wi-qURfFJkLJbRM0aez1bTuDJY3Yzmmx4yo";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export async function ensureSession() {
  const { data: { session } } = await supabase.auth.getSession();
  if (session?.user) return session.user;

  const { data, error } = await supabase.auth.signInAnonymously();
  if (error) return null;
  return data.user;
}

export async function fetchAllVotes() {
  const { data, error } = await supabase
    .from("language_votes")
    .select("id, user_id, symbol, category, branch, created_at")
    .order("created_at", { ascending: false });
  if (error) return [];
  return data || [];
}

export async function toggleLanguageVote({ userId, symbol, category, branch, alreadyVoted }) {
  if (alreadyVoted) {
    return supabase
      .from("language_votes")
      .delete()
      .match({ user_id: userId, symbol, category, branch });
  }
  return supabase
    .from("language_votes")
    .insert({ user_id: userId, symbol, category, branch });
}

export async function fetchReviewsForSymbol(symbol) {
  const { data, error } = await supabase
    .from("language_reviews")
    .select("id, user_id, symbol, branch, author_name, note, created_at, updated_at")
    .eq("symbol", symbol)
    .order("created_at", { ascending: false })
    .limit(60);
  if (error) return [];
  return data || [];
}

export async function fetchUpvotesForReviews(reviewIds) {
  if (!reviewIds || reviewIds.length === 0) return [];
  const { data, error } = await supabase
    .from("review_upvotes")
    .select("review_id, user_id")
    .in("review_id", reviewIds);
  if (error) return [];
  return data || [];
}

export async function toggleReviewUpvote({ reviewId, userId, alreadyUpvoted }) {
  if (alreadyUpvoted) {
    return supabase
      .from("review_upvotes")
      .delete()
      .match({ review_id: reviewId, user_id: userId });
  }
  return supabase
    .from("review_upvotes")
    .insert({ review_id: reviewId, user_id: userId });
}

export async function fetchRecentReviews(limit = 15) {
  const { data, error } = await supabase
    .from("language_reviews")
    .select("id, symbol, branch, author_name, note, created_at")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) return [];
  return data || [];
}

export async function submitLanguageReview({ userId, symbol, branch, authorName, note }) {
  return supabase
    .from("language_reviews")
    .insert({
      user_id: userId,
      symbol,
      branch,
      author_name: authorName,
      note
    });
}

export async function updateLanguageReview({ id, userId, note }) {
  return supabase
    .from("language_reviews")
    .update({ note, updated_at: new Date().toISOString() })
    .match({ id, user_id: userId });
}

export async function deleteLanguageReview({ id, userId }) {
  return supabase
    .from("language_reviews")
    .delete()
    .match({ id, user_id: userId });
}

export function subscribeToLive({ onVoteChange, onReviewChange }) {
  const channel = supabase
    .channel("cspt-live-feed")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "language_votes" },
      (payload) => onVoteChange && onVoteChange(payload)
    )
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "language_reviews" },
      (payload) => onReviewChange && onReviewChange(payload)
    )
    .subscribe();

  return () => supabase.removeChannel(channel);
}
