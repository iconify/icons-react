import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qc5untb6j.css';
import '../../css/x/xd1n9vbgg.css';
import '../../css/e/e928n9fpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qc5untb6j"/><path class="xd1n9vbgg"/><path class="e928n9fpg"/></g>`,
		"fallback": "fmicon:lock-slash-bold",
	});
}

export default Component;
