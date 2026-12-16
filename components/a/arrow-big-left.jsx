import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/s/sd84jxb2n.css';
import '../../css/w/wy3g7ybxv.css';
import '../../css/c/cs4dd2nrx.css';
import '../../css/f/fk7mw9onc.css';
import '../../css/n/ng0k_n8ca.css';
import '../../css/h/hgu46dbgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="sd84jxb2n wm-shadow"/><path class="wy3g7ybxv"/><path class="cs4dd2nrx"/><path class="fk7mw9onc"/><path class="ng0k_n8ca wm-shine"/><path class="hgu46dbgl wm-deco"/></g>`,
		"fallback": "withicons-sticker:arrow-big-left",
	});
}

export default Component;
