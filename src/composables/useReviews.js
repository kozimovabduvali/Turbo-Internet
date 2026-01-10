import { ref, onMounted } from "vue";
import axios from "axios";

function getRandomDate(start = new Date(2024, 0, 1), end = new Date()) {
  const date = new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );
  const options = { day: "numeric", month: "long", year: "numeric" };
  return date.toLocaleDateString("en-US", options);
}

export function useReviews() {
  const reviews = ref([]);
  const loading = ref(true);
  const error = ref(null);

  const fetchReviews = async () => {
    loading.value = true;
    error.value = null;

    try {
      const [res] = await Promise.all([
        axios.get("https://dummyjson.com/comments?limit=10"),
        new Promise((resolve) => setTimeout(resolve, 3000)),
      ]);

      reviews.value = res.data.comments.map((item) => ({
        id: item.id,
        img: `https://i.pravatar.cc/150?u=${item.user.id}`,
        name: item.user.username,
        date: getRandomDate(),
        rating: item.likes,
        text: item.body,
      }));
    } catch (e) {
      error.value = "Reviews error";
    } finally {
      loading.value = false;
    }
  };

  onMounted(fetchReviews);

  return { reviews, loading, error };
}
