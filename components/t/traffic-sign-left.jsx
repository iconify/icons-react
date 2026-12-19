import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ivl2zibid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ivl2zibid"/>`,
		"fallback": "qingicon:traffic-sign-left",
	});
}

export default Component;
