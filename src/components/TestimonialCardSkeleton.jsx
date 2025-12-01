function TestimonialCardSkeleton() {
	return (
		<article className="bg-white dark:bg-gray-700 rounded-2xl p-6 shadow-lg animate-pulse">
			{/* Rating Skeleton */}
			<div className="flex gap-1 mb-4">
				{[...Array(5)].map((_, i) => (
					<div
						key={i}
						className="w-5 h-5 bg-gray-300 dark:bg-gray-600 rounded"
					/>
				))}
			</div>

			{/* Quote Skeleton */}
			<div className="space-y-2 mb-6">
				<div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full" />
				<div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6" />
				<div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-4/6" />
			</div>

			{/* Author Skeleton */}
			<div className="flex items-center gap-4">
				<div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-full" />
				<div className="space-y-2 flex-1">
					<div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24" />
					<div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-20" />
				</div>
			</div>
		</article>
	)
}

export default TestimonialCardSkeleton

