<template>
	<footer class="w-full">
		<div
			class="w-full max-w-7xl mx-auto p-4 justify-between align-middle py-8 flex flex-row gap-6 border-t border-t-surface-200">
			<div>
				<!-- Branding -->
				<h2 class="text-xl font-semibold h-12">
					NPT4 Blueprint
				</h2>
				<!-- Navigation -->
				<h3 class="text-base mb-4">Explore</h3>
				<ul class="space-y-1 text-sm font-medium text-surface-700">
					<li>
						<NuxtLink to="/" rel="noopener noreferrer"
							class="p-ripple transition duration-200 hover:text-primary-800">
							Get Started</NuxtLink>
					</li>
					<li>
						<a href="https://erlankurnia.laness.id" target="_blank" rel="noopener noreferrer"
							class="p-ripple transition duration-200 hover:text-primary-800">Creator</a>
					</li>
					<li>
						<NuxtLink to="/" rel="noopener noreferrer"
							class="p-ripple transition duration-200 hover:text-primary-800">
							References</NuxtLink>
					</li>
				</ul>
			</div>

			<div class="w-auto flex flex-col pt-12">
				<!-- Social -->
				<h3 class="text-base mb-4">Stay Connected</h3>
				<div class="flex space-x-4 mb-4">
					<a href="https://github.com/krlan2789" target="_blank">
						<Button icon="pi pi-github" size="small" severity="primary" aria-label="GitHub"></Button>
					</a>
					<a href="https://web.facebook.com/krlan2789" target="_blank">
						<Button icon="pi pi-facebook" size="small" severity="primary" aria-label="Facebook"></Button>
					</a>
					<a href="https://www.instagram.com/krlan2789" target="_blank">
						<Button icon="pi pi-instagram" size="small" severity="primary" aria-label="Instagram"></Button>
					</a>
					<a href="https://www.linkedin.com/in/krlan2789" target="_blank">
						<Button icon="pi pi-linkedin" size="small" severity="primary" aria-label="Linkedin"></Button>
					</a>
				</div>

				<!-- Copyright -->
				<div class="flex flex-row flex-nowrap gap-1.5 justify-between text-center text-xs md:text-sm">
					<span class="flex justify-center align-middle items-center">
						<span class="w-4 h-auto aspect-square">
							<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
								<path
									d="M12 22c5.421 0 10-4.579 10-10S17.421 2 12 2 2 6.579 2 12s4.579 10 10 10zm0-18c4.337 0 8 3.663 8 8s-3.663 8-8 8-8-3.663-8-8 3.663-8 8-8z">
								</path>
								<path
									d="M12 17c.901 0 2.581-.168 3.707-1.292l-1.414-1.416C13.85 14.735 12.992 15 12 15c-1.626 0-3-1.374-3-3s1.374-3 3-3c.993 0 1.851.265 2.293.707l1.414-1.414C14.582 7.168 12.901 7 12 7c-2.757 0-5 2.243-5 5s2.243 5 5 5z">
								</path>
							</svg>
						</span>
						2026
					</span>
					<span class="size-1 bg-surface-400 my-auto"></span>
					<span class="flex justify-center align-middle items-center">Developed and built by
						<a class="font-bold text-primary ml-1" target="_blank"
							href="https://erlankurnia.laness.id">krlan2789</a></span>
				</div>
			</div>
		</div>
	</footer>
</template>
