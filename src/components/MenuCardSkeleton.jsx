function MenuCardSkeleton() {
	return (
		<article className="card animate-pulse">
			{/* Image Skeleton */}
			<div className="w-full h-56 bg-gray-300 dark:bg-gray-700" />

			{/* Content Skeleton */}
			<div className="p-6 space-y-4">
				{/* Title and Price */}
				<div className="flex items-start justify-between gap-4">
					<div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4" />
					<div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-16" />
				</div>

				{/* Description Lines */}
				<div className="space-y-2">
					<div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full" />
					<div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6" />
					<div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-4/6" />
				</div>

				{/* Button Skeleton */}
				<div className="h-12 bg-gray-300 dark:bg-gray-700 rounded-lg w-full" />
			</div>
		</article>
	)
}

export default MenuCardSkeleton

