import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x6d-m8kxi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-k x6d-m8kxi"/>`,
		"fallback": "withicons:rat-gloss",
	});
}

export default Component;
