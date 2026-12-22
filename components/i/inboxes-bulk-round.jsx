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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.lam0esbtq {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m2.051 8.684l1-3c.292-.874.711-1.718 1.327-2.411C5.056 2.51 5.961 2 7 2h10c1.039 0 1.944.51 2.622 1.273c.616.693 1.035 1.537 1.327 2.411l1 3A1 1 0 0 1 22 9v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5V9a1 1 0 0 1 .051-.316");
}

.p6asiz6uj {
  d: path("M6 8c1.317 0 2.748.335 3.707 1.293c.556.555 1.544.707 2.293.707s1.737-.152 2.293-.707c.459-.459 1.038-.777 1.651-.982A6.5 6.5 0 0 1 18 8h3a1 1 0 0 1 0 2h-3c-.749 0-1.737.152-2.293.707c-.459.459-1.038.777-1.651.982c-.661.22-1.36.311-2.056.311c-1.317 0-2.748-.335-3.707-1.293C7.737 10.152 6.749 10 6 10H3a1 1 0 0 1 0-2Zm0 6c1.317 0 2.748.335 3.707 1.293c.556.555 1.544.707 2.293.707s1.737-.152 2.293-.707c.459-.459 1.038-.777 1.651-.982A6.5 6.5 0 0 1 18 14h3a1 1 0 0 1 0 2h-3c-.749 0-1.737.152-2.293.707c-.459.459-1.038.777-1.651.982c-.661.22-1.36.311-2.056.311c-1.317 0-2.748-.335-3.707-1.293C7.737 16.152 6.749 16 6 16H3a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="lam0esbtq"/><path class="p6asiz6uj"/></g>`,
		"fallback": "coolicons:inboxes-bulk-round",
	});
}

export default Component;
