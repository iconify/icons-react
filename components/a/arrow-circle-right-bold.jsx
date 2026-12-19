import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lt242bbrb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lt242bbrb"/>`,
		"fallback": "fmicon:arrow-circle-right-bold",
	});
}

export default Component;
