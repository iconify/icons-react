import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aty5_keqt.css';
import '../../css/u/u7h1-leds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aty5_keqt"/><path class="u7h1-leds"/>`,
		"fallback": "pikaicons:chevron-big-left-contrast",
	});
}

export default Component;
