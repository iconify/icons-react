import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/keq-3qx6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="keq-3qx6g"/>`,
		"fallback": "qingicon:battery-lightning-l",
	});
}

export default Component;
