import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h73a8zbfp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h73a8zbfp"/>`,
		"fallback": "kineticons:cline-logo-filled",
	});
}

export default Component;
