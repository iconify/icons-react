import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dgb33d9hk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dgb33d9hk"/>`,
		"fallback": "kineticons:qubes-os-logo-filled",
	});
}

export default Component;
