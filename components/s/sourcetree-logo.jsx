import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g_7_rbc9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g_7_rbc9f"/>`,
		"fallback": "kineticons:sourcetree-logo",
	});
}

export default Component;
