import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t-78w24qd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t-78w24qd"/>`,
		"fallback": "qingicon:building-2",
	});
}

export default Component;
