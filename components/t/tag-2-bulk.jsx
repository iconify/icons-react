import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y8kh69bdf.css';
import '../../css/p/p64wffhvd.css';
import '../../css/v/vmcamzbxc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y8kh69bdf"/><path class="p64wffhvd"/><path class="vmcamzbxc"/></g>`,
		"fallback": "fmicon:tag-2-bulk",
	});
}

export default Component;
