import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/peb-3bc7m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="peb-3bc7m"/>`,
		"fallback": "kineticons:remix-logo",
	});
}

export default Component;
