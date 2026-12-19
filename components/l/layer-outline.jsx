import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mgw-n8odj.css';
import '../../css/q/q0mbxmboc.css';
import '../../css/c/cwjamgbvm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mgw-n8odj"/><path class="q0mbxmboc"/><path class="cwjamgbvm"/></g>`,
		"fallback": "fmicon:layer-outline",
	});
}

export default Component;
