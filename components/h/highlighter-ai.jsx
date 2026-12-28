import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dr8ma0aff.css';
import '../../css/x/x8wut0kjs.css';
import '../../css/j/j8mhj0yfm.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dr8ma0aff"/><path class="x8wut0kjs"/><path class="j8mhj0yfm"/><path class="jpu8wybpy"/></g>`,
		"fallback": "kubai-line:highlighter-ai",
	});
}

export default Component;
