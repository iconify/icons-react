import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/poyu3w75y.css';
import '../../css/j/j51tdqa4q.css';
import '../../css/x/xw9s9gpmn.css';
import '../../css/w/wxqnzth7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="poyu3w75y"/><path class="j51tdqa4q"/><path class="xw9s9gpmn"/><path class="wxqnzth7v"/></g>`,
		"fallback": "kubai-line:trash",
	});
}

export default Component;
