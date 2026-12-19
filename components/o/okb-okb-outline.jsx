import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t3mbt0b1z.css';
import '../../css/s/sfwmobg1z.css';
import '../../css/n/nc72ohbfs.css';
import '../../css/q/qa3hdrnnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t3mbt0b1z"/><path class="sfwmobg1z"/><path class="nc72ohbfs"/><path class="qa3hdrnnq"/></g>`,
		"fallback": "fmicon:okb-okb-outline",
	});
}

export default Component;
