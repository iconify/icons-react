import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/doa1mxb4v.css';
import '../../css/u/u2f4u8crc.css';
import '../../css/r/ryhryvb7n.css';
import '../../css/r/rqnsckbbk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="doa1mxb4v"/><path class="u2f4u8crc"/><path class="ryhryvb7n"/><path class="rqnsckbbk"/></g>`,
		"fallback": "kubai-line:teapot",
	});
}

export default Component;
