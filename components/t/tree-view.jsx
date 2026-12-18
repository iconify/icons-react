import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/yz9jthq_j.css';
import '../../css/f/f1iv1kbdp.css';
import '../../css/h/h_fc7ii-c.css';
import '../../css/y/ybo-8bbyd.css';
import '../../css/p/pz37v_61a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="yz9jthq_j"/><path class="f1iv1kbdp"/><path class="h_fc7ii-c"/><path class="ybo-8bbyd"/><path class="pz37v_61a"/></g>`,
		"fallback": "biskit:tree-view",
	});
}

export default Component;
