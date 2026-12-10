import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.y2f15hb4r {
  fill: currentColor;
  d: path("M14 3a3 3 0 0 1 2.995 2.823L17 6v4h-4l-.177.005a3 3 0 0 0-2.818 2.818L10 13v4H6a3 3 0 0 1-2.995-2.823L3 14v-3.582q.47.08 1 .082c1.283 0 2.307-.358 3.015-1.032l.02-.02q.341.052.715.052c1.008 0 1.844-.282 2.434-.843c.588-.56.816-1.29.816-1.957a2.2 2.2 0 0 0-1.28-1.999A2.24 2.24 0 0 0 10.235 3zm2.9 8.001a2 2 0 0 1-.358.652l-.128.14l-4.621 4.621c-.224.224-.496.39-.792.486L11 13l.006-.15a2 2 0 0 1 1.838-1.844L13 11zM5.4 5.5A1.6 1.6 0 0 1 7 7.1c0 1.183-.8 2.4-3 2.4S1 8.283 1 7.1a1.6 1.6 0 0 1 1.6-1.6zm3.4 0A1.2 1.2 0 0 1 10 6.7c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 8 7.1a2.6 2.6 0 0 0-.55-1.6zM4 1a1.75 1.75 0 1 1 0 3.5A1.75 1.75 0 0 1 4 1m4 1a1.25 1.25 0 1 1 0 2.5A1.25 1.25 0 0 1 8 2");
}
</style><path class="y2f15hb4r"/>`,
		"fallback": "fluent:note-people-20-filled",
	});
}

export default Component;
