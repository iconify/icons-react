import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vd4cu32sh.css';
import '../../css/s/s9-ocmbax.css';
import '../../css/w/wtr_xnb1d.css';
import '../../css/a/a_qo3pbya.css';
import '../../css/r/rijsq5vmm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vd4cu32sh"/><path class="s9-ocmbax"/><path class="wtr_xnb1d"/><path class="a_qo3pbya"/><path class="rijsq5vmm"/></g>`,
		"fallback": "biskit:sort-horizontal-circle",
	});
}

export default Component;
