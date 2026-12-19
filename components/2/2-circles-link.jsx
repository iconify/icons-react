import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ir1sx4lgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ir1sx4lgq"/>`,
		"fallback": "qingicon:2-circles-link",
	});
}

export default Component;
