import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j6nmbxb0z.css';
import '../../css/o/o5kh9ur_z.css';
import '../../css/r/r5ugkn1zr.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="j6nmbxb0z"/><path class="o5kh9ur_z"/><path class="r5ugkn1zr"/><path class="qeb0icuyk"/></g>`,
		"fallback": "kubai-line:hard-drive-ai",
	});
}

export default Component;
