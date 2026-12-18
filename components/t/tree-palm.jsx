import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qe16v4bsg.css';
import '../../css/l/l47rxtbrd.css';
import '../../css/x/xm1oxsb4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qe16v4bsg"/><path class="l47rxtbrd"/><path class="xm1oxsb4v"/></g>`,
		"fallback": "kubai-line:tree-palm",
	});
}

export default Component;
