import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/on5-k1b2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="on5-k1b2w"/>`,
		"fallback": "kineticons:authentik-logo-filled",
	});
}

export default Component;
