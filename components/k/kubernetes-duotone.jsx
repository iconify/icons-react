import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kg2njmb_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kg2njmb_q primary"/>`,
		"fallback": "iconaut:kubernetes-duotone",
	});
}

export default Component;
