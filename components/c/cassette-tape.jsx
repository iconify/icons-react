import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qkpf7-2jn.css';
import '../../css/n/nnzchgbnn.css';
import '../../css/f/fbe7c4mzz.css';
import '../../css/d/dx-ctcbem.css';
import '../../css/q/qvi-lfb1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="qkpf7-2jn wm-shadow"/><path class="nnzchgbnn wm-shadow"/><path class="fbe7c4mzz"/><path class="dx-ctcbem"/><path class="qvi-lfb1c"/></g>`,
		"fallback": "withicons-brutal:cassette-tape",
	});
}

export default Component;
