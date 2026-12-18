import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jxs4a68hc.css';
import '../../css/y/yfi8_rb2h.css';
import '../../css/r/r7hjjjoeh.css';
import '../../css/n/nih33cczs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jxs4a68hc"/><path class="yfi8_rb2h"/><path class="r7hjjjoeh"/><path class="nih33cczs"/></g>`,
		"fallback": "kubai-line:sync",
	});
}

export default Component;
