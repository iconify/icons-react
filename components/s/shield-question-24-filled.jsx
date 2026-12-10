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
		"content": `<style>.hrj-_5fzt {
  fill: currentColor;
  d: path("M12.01 22H12l.005-.001zm-.4-19.89c.24-.15.54-.15.78 0c4.28 2.62 7.89 2.99 7.93 2.99c.38.04.68.36.68.75V12c0 7.24-8.42 9.86-8.78 9.97a.8.8 0 0 1-.43 0C11.43 21.86 3 19.24 3 12V5.85c0-.39.29-.71.68-.75c.04 0 3.65-.38 7.93-2.99M12 15a1 1 0 1 0 0 2a1 1 0 0 0 0-2m0-8a2.75 2.75 0 0 0-2.75 2.75a.75.75 0 0 0 1.5 0a1.25 1.25 0 1 1 2.5 0c0 .447-.248.737-.78 1.268l-.047.047c-.47.469-1.173 1.167-1.173 2.285a.75.75 0 0 0 1.5 0c0-.45.25-.741.78-1.27l.05-.05c.469-.467 1.17-1.165 1.17-2.28A2.75 2.75 0 0 0 12 7");
}
</style><path class="hrj-_5fzt"/>`,
		"fallback": "fluent:shield-question-24-filled",
	});
}

export default Component;
