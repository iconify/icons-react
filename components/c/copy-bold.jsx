import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fhh3i9tjq.css';
import '../../css/b/b7w44xbjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fhh3i9tjq"/><path class="b7w44xbjx"/></g>`,
		"fallback": "fmicon:copy-bold",
	});
}

export default Component;
