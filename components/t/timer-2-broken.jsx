import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/evd_udn_h.css';
import '../../css/b/bz_gadczn.css';
import '../../css/j/jge6y-rmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="evd_udn_h"/><path class="bz_gadczn"/><path class="jge6y-rmh"/></g>`,
		"fallback": "fmicon:timer-2-broken",
	});
}

export default Component;
