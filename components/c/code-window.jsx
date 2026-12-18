import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/o5ti_hb_v.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/k/kjfjlfq0x.css';
import '../../css/m/mhqt-holx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="o5ti_hb_v"/><path class="fowo-6w1j"/><path class="kjfjlfq0x"/><path class="mhqt-holx"/></g>`,
		"fallback": "biskit:code-window",
	});
}

export default Component;
