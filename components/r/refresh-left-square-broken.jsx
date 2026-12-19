import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ajj3zzbjm.css';
import '../../css/w/wv_-5yb_q.css';
import '../../css/r/r_gj3s_0b.css';
import '../../css/i/imb1_vbcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ajj3zzbjm"/><path class="wv_-5yb_q"/><path class="r_gj3s_0b"/><path class="imb1_vbcb"/></g>`,
		"fallback": "fmicon:refresh-left-square-broken",
	});
}

export default Component;
