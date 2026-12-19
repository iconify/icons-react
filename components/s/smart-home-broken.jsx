import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qs82tr2ed.css';
import '../../css/j/jha843-2i.css';
import '../../css/p/pc60mpb-p.css';
import '../../css/t/tykkv-b7v.css';
import '../../css/f/fnrq_xo_k.css';
import '../../css/w/wx07gjntp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qs82tr2ed"/><path class="jha843-2i"/><path class="pc60mpb-p"/><path class="tykkv-b7v"/><path class="fnrq_xo_k"/><path class="wx07gjntp"/></g>`,
		"fallback": "fmicon:smart-home-broken",
	});
}

export default Component;
