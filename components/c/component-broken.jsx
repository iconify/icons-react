import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lmlb8-bmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lmlb8-bmo"/>`,
		"fallback": "fmicon:component-broken",
	});
}

export default Component;
