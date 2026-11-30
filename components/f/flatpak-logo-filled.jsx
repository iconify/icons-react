import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/stp72s52i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="stp72s52i"/>`,
		"fallback": "kineticons:flatpak-logo-filled",
	});
}

export default Component;
