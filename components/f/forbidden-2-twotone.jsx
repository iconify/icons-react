import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ij3mhdcrd.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/k/ktxcwbcso.css';
import '../../css/b/b4fi_4bhm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ij3mhdcrd"/><g class="n52mgrb1s"><path class="ktxcwbcso"/><path class="b4fi_4bhm"/></g></g>`,
		"fallback": "fmicon:forbidden-2-twotone",
	});
}

export default Component;
