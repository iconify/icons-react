import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cvm6h6o6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cvm6h6o6u"/>`,
		"fallback": "cbi:lampada-parete",
	});
}

export default Component;
