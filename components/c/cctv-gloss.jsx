import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oxqzgkb1a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oxqzgkb1a wm-k"/>`,
		"fallback": "withicons:cctv-gloss",
	});
}

export default Component;
