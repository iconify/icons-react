import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qij2x2b7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qij2x2b7x"/>`,
		"fallback": "qingicon:shape-short-rectangle-tall",
	});
}

export default Component;
