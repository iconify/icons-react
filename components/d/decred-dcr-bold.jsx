import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s4ix2lbbo.css';
import '../../css/m/mf3e1bjfs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s4ix2lbbo"/><path class="mf3e1bjfs"/></g>`,
		"fallback": "fmicon:decred-dcr-bold",
	});
}

export default Component;
