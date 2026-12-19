import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g49j3ibex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g49j3ibex"/>`,
		"fallback": "fmicon:text-block-bold",
	});
}

export default Component;
