import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/psxollhmi.css';
import '../../css/m/mhd7egbrb.css';
import '../../css/a/a-e7nm5ri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="psxollhmi"/><path class="mhd7egbrb"/><path class="a-e7nm5ri"/></g>`,
		"fallback": "fmicon:speedometer-twotone",
	});
}

export default Component;
