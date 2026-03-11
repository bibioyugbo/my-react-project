export default function MovieAccess() {
    const hasSubscription = false;

    if (hasSubscription) {
        return <p>Now playing 🎬</p>;
    } else {
        return <p>Please subscribe to watch this movie</p>;
    }
}

export function MovieReviews() {}
export function MovieTrailer() {}