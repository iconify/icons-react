import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/dfli82jlv.css';
import '../../css/o/oy_apiq6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="dfli82jlv"/><path class="oy_apiq6z"/></g>`,
		"fallback": "kubai-line:atom",
	});
}

export default Component;
