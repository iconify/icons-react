import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.imlk4nbjt {
  fill: currentColor;
  d: path("m2.051 8.684l1-3c.292-.874.711-1.718 1.327-2.411C5.056 2.51 5.961 2 7 2h10c1.039 0 1.944.51 2.622 1.273c.616.693 1.035 1.537 1.327 2.411l.999 2.999l.001.001A1 1 0 0 1 22 9v5h-4c-1.317 0-2.748.335-3.707 1.293c-.556.555-1.544.707-2.293.707s-1.737-.152-2.293-.707c-.459-.459-1.038-.777-1.651-.982A6.5 6.5 0 0 0 6 14H2V9a1 1 0 0 1 .051-.316m17-2.368C18.768 5.466 18.071 4.001 17 4H7c-1.071.001-1.768 1.466-2.051 2.316L4.387 8H6c1.317 0 2.748.335 3.707 1.293c.556.555 1.544.707 2.293.707s1.737-.152 2.293-.707c.459-.459 1.038-.777 1.651-.982A6.5 6.5 0 0 1 18 8h1.613ZM6 16c.749 0 1.737.152 2.293.707c.459.459 1.038.777 1.651.982c.661.22 1.36.311 2.056.311c1.317 0 2.748-.335 3.707-1.293C16.263 16.152 17.251 16 18 16h4v1a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5v-1Z");
}
</style><path class="imlk4nbjt"/>`,
		"fallback": "coolicons:inboxes-fill-round",
	});
}

export default Component;
