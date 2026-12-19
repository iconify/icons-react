import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t0k3dtbnn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t0k3dtbnn"/>`,
		"fallback": "qingicon:mail-arrow-right",
	});
}

export default Component;
