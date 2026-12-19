import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn62y5hcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xn62y5hcw"/>`,
		"fallback": "qingicon:circle-chevron-double-down",
	});
}

export default Component;
