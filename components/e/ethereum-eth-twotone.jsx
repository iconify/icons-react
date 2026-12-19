import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pzi1hwugz.css';
import '../../css/h/hfu_veb1g.css';
import '../../css/h/hnahplbjr.css';
import '../../css/l/laf3b_bet.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="pzi1hwugz"/><path class="hfu_veb1g"/><path class="hnahplbjr"/><path class="laf3b_bet"/></g>`,
		"fallback": "fmicon:ethereum-eth-twotone",
	});
}

export default Component;
