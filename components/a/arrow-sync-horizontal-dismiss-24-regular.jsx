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
		"content": `<style>.biombv4gd {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11M7.25 14.5a.75.75 0 0 1 0 1.5H5.657a7.5 7.5 0 0 0 5.647 3.467a6.5 6.5 0 0 0 .72 1.532L12 21a8.99 8.99 0 0 1-7.5-4.03v1.78a.75.75 0 0 1-1.5 0v-3.5a.75.75 0 0 1 .75-.75zm12.604.646a.5.5 0 0 0-.707 0L17.5 16.793l-1.646-1.646a.5.5 0 1 0-.707.707l1.646 1.646l-1.646 1.646a.5.5 0 1 0 .707.707l1.646-1.646l1.646 1.646a.5.5 0 1 0 .707-.707L18.208 17.5l1.646-1.646a.5.5 0 0 0 0-.707M12 3a8.99 8.99 0 0 1 7.5 4.027V5.25a.75.75 0 0 1 1.5 0v3.5a.75.75 0 0 1-.75.75h-3.5a.75.75 0 0 1 0-1.5h1.593A7.49 7.49 0 0 0 12 4.5a7.5 7.5 0 0 0-7.463 6.751c-.04.412-.373.749-.787.749s-.753-.338-.719-.75A9 9 0 0 1 12 3");
}
</style><path class="biombv4gd"/>`,
		"fallback": "fluent:arrow-sync-horizontal-dismiss-24-regular",
	});
}

export default Component;
