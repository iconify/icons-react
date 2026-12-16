import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gvgs8cbhd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gvgs8cbhd wm-k"/>`,
		"fallback": "withicons:crutch-gloss",
	});
}

export default Component;
