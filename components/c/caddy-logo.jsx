import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nue_lrb1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nue_lrb1h"/>`,
		"fallback": "kineticons:caddy-logo",
	});
}

export default Component;
