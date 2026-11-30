import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cfh2k6bnq.css';
import '../../css/l/lx9jc3bxn.css';
import '../../css/d/diillebmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cfh2k6bnq"/><path class="lx9jc3bxn"/><path class="diillebmt"/></g>`,
		"fallback": "kubai-line:square-terminal",
	});
}

export default Component;
