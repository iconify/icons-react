import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pwyq4u11y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pwyq4u11y"/>`,
		"fallback": "qingicon:chart-pie-2",
	});
}

export default Component;
