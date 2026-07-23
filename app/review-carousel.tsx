"use client";
import { useRef } from "react";
const reviews = [
  { quote: "They walked me through which limbs actually needed to come down and why. The crew was careful around our garden, and the yard looked better when they left than when they arrived.", name: "Megan R.", location: "Salem, VA", service: "Tree Pruning" },
  { quote: "A large oak had started leaning toward our garage. Green Valley gave us a clear estimate, showed up when promised, and handled a difficult removal without damaging the driveway.", name: "Thomas B.", location: "Roanoke, VA", service: "Tree Removal" },
  { quote: "We called after a storm dropped a big limb across the back fence. They responded quickly, made the area safe, and came back the next morning to finish the cleanup.", name: "Carla M.", location: "Glenvar, VA", service: "Emergency Service" },
  { quote: "The estimate was straightforward and the stump was gone in less time than I expected. They even raked the area and moved the grindings where I could use them for mulch.", name: "David L.", location: "Cave Spring, VA", service: "Stump Grinding" },
];
export function ReviewCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const move = (direction: number) => trackRef.current?.scrollBy({ left: direction * trackRef.current.clientWidth, behavior: "smooth" });
  return <section className="reviews-section section-pad"><div className="reviews-heading"><div className="section-number">CUSTOMER REVIEWS</div><h2 className="section-title reveal">Kind words from<br /><em>happy customers.</em></h2><p className="reveal">Swipe or use the arrows <span aria-hidden="true">→</span></p></div><div className="reviews-carousel"><button className="review-arrow review-arrow-prev" onClick={() => move(-1)} aria-label="Previous review">←</button><div className="reviews-track" aria-label="Customer reviews" ref={trackRef}>{reviews.map((review) => <article className="review-card reveal" key={review.name}><span className="review-stars" aria-label="Five star review">★★★★★</span><blockquote>“{review.quote}”</blockquote><div className="review-meta"><strong>{review.name}</strong><span>{review.location}</span><small>{review.service}</small></div></article>)}</div><button className="review-arrow review-arrow-next" onClick={() => move(1)} aria-label="Next review">→</button></div></section>;
}
