import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dhu8xccup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dhu8xccup"/>`,
		"fallback": "qingicon:4-circles-connect-left",
	});
}

export default Component;
