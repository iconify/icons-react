import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fm_udhp0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fm_udhp0n"/>`,
		"fallback": "qingicon:vpn",
	});
}

export default Component;
