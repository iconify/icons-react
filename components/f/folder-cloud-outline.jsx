import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i4qn8_twp.css';
import '../../css/j/jb8c3-bec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i4qn8_twp"/><path class="jb8c3-bec"/></g>`,
		"fallback": "fmicon:folder-cloud-outline",
	});
}

export default Component;
