import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tyr9odbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tyr9odbbh"/>`,
		"fallback": "qingicon:clipboard-arrow-up",
	});
}

export default Component;
