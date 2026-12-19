import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j5m94rnai.css';
import '../../css/s/szpjk6a0t.css';
import '../../css/e/evd_udn_h.css';
import '../../css/b/bz_gadczn.css';
import '../../css/d/d7a-c2bem.css';
import '../../css/e/ej1jpccvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j5m94rnai"/><path class="szpjk6a0t"/><path class="evd_udn_h"/><path class="bz_gadczn"/><path class="d7a-c2bem"/><path class="ej1jpccvk"/></g>`,
		"fallback": "fmicon:timer-pause-broken",
	});
}

export default Component;
