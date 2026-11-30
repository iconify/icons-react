import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7ru3sb_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j7ru3sb_r"/>`,
		"fallback": "kineticons:cloudflare-one-one-one-one-logo-filled",
	});
}

export default Component;
