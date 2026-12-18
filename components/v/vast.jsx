import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m9h7ohbwv.css';
import '../../css/j/j95_en9ym.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m9h7ohbwv"/><path class="j95_en9ym"/>`,
		"fallback": "selfhst:vast",
	});
}

export default Component;
