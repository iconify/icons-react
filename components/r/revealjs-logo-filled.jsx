import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c7ci2z9dg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c7ci2z9dg"/>`,
		"fallback": "kineticons:revealjs-logo-filled",
	});
}

export default Component;
