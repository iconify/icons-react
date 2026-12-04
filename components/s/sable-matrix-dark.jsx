import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ydl69zaxv.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ydl69zaxv"/>`,
		"fallback": "selfhst:sable-matrix-dark",
	});
}

export default Component;
