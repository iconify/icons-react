import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m28-eabtm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m28-eabtm"/>`,
		"fallback": "qingicon:square-arrow-in-down-right",
	});
}

export default Component;
