import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hx-b_wn-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hx-b_wn-z"/>`,
		"fallback": "qingicon:circle-arrow-out-down-right-s",
	});
}

export default Component;
