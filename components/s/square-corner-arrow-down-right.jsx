import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kaq-0dvvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kaq-0dvvb"/>`,
		"fallback": "qingicon:square-corner-arrow-down-right",
	});
}

export default Component;
