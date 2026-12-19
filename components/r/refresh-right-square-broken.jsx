import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1sfxou2p.css';
import '../../css/u/uk_i23i_m.css';
import '../../css/m/mwspcrblc.css';
import '../../css/i/imb1_vbcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u1sfxou2p"/><path class="uk_i23i_m"/><path class="mwspcrblc"/><path class="imb1_vbcb"/></g>`,
		"fallback": "fmicon:refresh-right-square-broken",
	});
}

export default Component;
