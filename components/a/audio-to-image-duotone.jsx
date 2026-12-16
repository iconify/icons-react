import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ul18yh43u.css';
import '../../css/x/xd1riubcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary ul18yh43u"/><path class="primary xd1riubcd"/></g>`,
		"fallback": "iconaut:audio-to-image-duotone",
	});
}

export default Component;
