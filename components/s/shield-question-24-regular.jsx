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
		"content": `<style>.k6qb0uroo {
  fill: currentColor;
  d: path("M12.01 22H12l.005-.001zm-.4-19.89c.24-.15.54-.15.78 0c4.28 2.62 7.89 2.99 7.93 2.99c.38.04.68.36.68.75V12c0 7.24-8.42 9.86-8.78 9.97a.8.8 0 0 1-.43 0C11.43 21.86 3 19.24 3 12V5.85c0-.39.29-.71.68-.75c.04 0 3.65-.38 7.93-2.99m.4 1.52C8.66 5.6 5.77 6.28 4.51 6.5V12c0 5.53 6.25 8.02 7.5 8.46c1.25-.44 7.5-2.93 7.5-8.46V6.5c-1.27-.22-4.15-.91-7.5-2.87M12 15a1 1 0 1 1 0 2a1 1 0 0 1 0-2m0-8a2.75 2.75 0 0 1 2.75 2.75c0 1.115-.701 1.813-1.17 2.28l-.05.05c-.53.529-.78.82-.78 1.27a.75.75 0 0 1-1.5 0c0-1.118.702-1.816 1.173-2.285l.047-.047c.532-.531.78-.821.78-1.268a1.25 1.25 0 1 0-2.5 0a.75.75 0 0 1-1.5 0A2.75 2.75 0 0 1 12 7");
}
</style><path class="k6qb0uroo"/>`,
		"fallback": "fluent:shield-question-24-regular",
	});
}

export default Component;
