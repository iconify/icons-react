import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/m/mmgh7ud6i.css';
import '../../css/k/ktwrf2bnf.css';
import '../../css/n/nbt4sebro.css';
import '../../css/r/rh-hgtbsk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="mmgh7ud6i"/><path class="ktwrf2bnf"/><path class="nbt4sebro"/><path class="rh-hgtbsk"/></g>`,
		"fallback": "fmicon:flash-twotone",
	});
}

export default Component;
