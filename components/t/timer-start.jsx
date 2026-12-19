import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/evd_udn_h.css';
import '../../css/a/aazffkb2f.css';
import '../../css/b/bz_gadczn.css';
import '../../css/o/o0jt99bwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="evd_udn_h"/><path class="aazffkb2f"/><path class="bz_gadczn"/><path class="o0jt99bwu"/></g>`,
		"fallback": "fmicon:timer-start",
	});
}

export default Component;
