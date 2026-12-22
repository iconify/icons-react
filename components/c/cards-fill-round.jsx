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
		"content": `<style>.gl-cgac8p {
  fill: currentColor;
  d: path("m15.039 2.097l2.942.588a5 5 0 0 1 3.922 5.884l-.981 4.903a4.9 4.9 0 0 1-.848 1.945a4.9 4.9 0 0 1-1.579 1.418a1 1 0 1 1-.99-1.737a3 3 0 0 0 .947-.851a3 3 0 0 0 .509-1.167l.981-4.903a3.003 3.003 0 0 0-2.354-3.53l-2.941-.589a3 3 0 0 0-2.573.692a1 1 0 1 1-1.323-1.5a4.94 4.94 0 0 1 2.009-1.079a4.95 4.95 0 0 1 2.279-.074M2 12a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5Z");
}
</style><path class="gl-cgac8p"/>`,
		"fallback": "coolicons:cards-fill-round",
	});
}

export default Component;
