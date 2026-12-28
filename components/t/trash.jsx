import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cgzgfbchf.css';
import '../../css/j/j51tdqa4q.css';
import '../../css/x/xw9s9gpmn.css';
import '../../css/t/t950zgber.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cgzgfbchf"/><path class="j51tdqa4q"/><path class="xw9s9gpmn"/><path class="t950zgber"/></g>`,
		"fallback": "kubai-line:trash",
	});
}

export default Component;
