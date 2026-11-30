import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pyxuho8ge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pyxuho8ge"/>`,
		"fallback": "kineticons:kaniko-logo-filled",
	});
}

export default Component;
