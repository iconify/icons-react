import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dpva0_m4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dpva0_m4q wm-k"/>`,
		"fallback": "withicons:shrimp-gloss",
	});
}

export default Component;
