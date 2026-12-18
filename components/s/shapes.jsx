import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y0abvyb8z.css';
import '../../css/j/j7in5c3jq.css';
import '../../css/h/hqb71gbvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y0abvyb8z"/><path class="j7in5c3jq"/><path class="hqb71gbvp"/></g>`,
		"fallback": "kubai-line:shapes",
	});
}

export default Component;
