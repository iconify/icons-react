import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u5de3n5ym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u5de3n5ym"/>`,
		"fallback": "esoteric:aspect-semi-sextile",
	});
}

export default Component;
