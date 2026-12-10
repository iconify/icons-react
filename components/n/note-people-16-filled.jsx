import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.iv3c6u4tx {
  fill: currentColor;
  d: path("M11.5 2A2.5 2.5 0 0 1 14 4.5V8h-3.5A2.5 2.5 0 0 0 8 10.5V14H4.5A2.5 2.5 0 0 1 2 11.5V9.418q.47.08 1 .082c1.283 0 2.307-.358 3.015-1.032l.02-.02q.341.052.715.052c1.008 0 1.844-.282 2.434-.843c.588-.56.816-1.29.816-1.957a2.2 2.2 0 0 0-1.28-1.999A2.24 2.24 0 0 0 9.235 2zm2.358 7a2.5 2.5 0 0 1-.59.94l-3.329 3.328a2.5 2.5 0 0 1-.939.59V10.5A1.5 1.5 0 0 1 10.5 9zM4.4 4.5A1.6 1.6 0 0 1 6 6.1c0 1.183-.8 2.4-3 2.4S0 7.283 0 6.1a1.6 1.6 0 0 1 1.6-1.6zm3.4 0A1.2 1.2 0 0 1 9 5.7c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 7 6.1a2.6 2.6 0 0 0-.55-1.6zM3 0a1.75 1.75 0 1 1 0 3.5A1.75 1.75 0 0 1 3 0m4 1a1.25 1.25 0 1 1 0 2.5A1.25 1.25 0 0 1 7 1");
}
</style><path class="iv3c6u4tx"/>`,
		"fallback": "fluent:note-people-16-filled",
	});
}

export default Component;
