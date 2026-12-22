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
		"content": `<style>.stjvr9bps {
  fill: currentColor;
  d: path("M4.393 5.054a5.001 5.001 0 1 1 9.213 3.893a5.001 5.001 0 0 1-9.213-3.893M13 18a5 5 0 1 1 10.001.001A5 5 0 0 1 13 18m-2.423 4H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .714-3.079a6.9 6.9 0 0 1 1.995-2.452a6.9 6.9 0 0 1 2.878-1.323a6.9 6.9 0 0 1 3.165.075a1.003 1.003 0 0 1 .688 1.319a7 7 0 0 0-.445 2.549c.01.87.183 1.731.509 2.537A1 1 0 0 1 10.577 22M15 18a3 3 0 1 0 6 0a3 3 0 0 0-6 0m4-1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0");
}
</style><path class="stjvr9bps"/>`,
		"fallback": "coolicons:user-clock-corner-fill-round",
	});
}

export default Component;
