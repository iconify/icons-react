import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/jy8l1_brl.css';
import '../../css/p/pe15wn1er.css';
import '../../css/s/s-ny6jwbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="jy8l1_brl"/><path class="pe15wn1er"/><path class="s-ny6jwbi"/></g>`,
		"fallback": "fmicon:line-arrow-up-broken",
	});
}

export default Component;
