import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.asu8ls9kd {
  fill: currentColor;
  d: path("M16 30c-.09 0-.19-.01-.28-.04C14.52 29.58 4 25.97 4 15.75V7.2c0-.5.37-.93.87-1.01c1.15-.18 5.33-1.01 10.63-4.06c.31-.18.7-.18 1.01 0c5.3 3.05 9.47 3.88 10.62 4.06c.5.08.87.5.87 1.01v8.55c0 10.22-10.51 13.83-11.71 14.21c-.09.03-.19.04-.29.04m.01-27C10.69 6.05 6.56 6.94 5.03 7.18L5 15.75c0 9.5 9.89 12.9 11.02 13.25C17.12 28.64 27 25.26 27 15.75V7.2c-1.56-.26-5.7-1.15-10.99-4.2");
}
</style><path class="asu8ls9kd"/>`,
		"fallback": "fluent:shield-32-light",
	});
}

export default Component;
