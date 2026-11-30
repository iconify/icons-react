import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pfb37-byb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pfb37-byb"/>`,
		"fallback": "kineticons:nano-stores-logo-filled",
	});
}

export default Component;
