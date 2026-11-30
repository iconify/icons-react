import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pqy8sxb1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pqy8sxb1r"/>`,
		"fallback": "kineticons:devexpress-logo-filled",
	});
}

export default Component;
