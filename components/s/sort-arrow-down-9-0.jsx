import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q_pn4-bcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q_pn4-bcb"/>`,
		"fallback": "qingicon:sort-arrow-down-9-0",
	});
}

export default Component;
