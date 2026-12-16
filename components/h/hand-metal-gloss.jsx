import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oce7a78sg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oce7a78sg wm-k"/>`,
		"fallback": "withicons:hand-metal-gloss",
	});
}

export default Component;
