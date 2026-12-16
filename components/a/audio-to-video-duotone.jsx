import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yoeciqbeo.css';
import '../../css/y/ygw3ylbcq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary yoeciqbeo"/><path class="primary ygw3ylbcq"/></g>`,
		"fallback": "iconaut:audio-to-video-duotone",
	});
}

export default Component;
