import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u62ew1eqb.css';
import '../../css/q/qy7v-tbpo.css';
import '../../css/d/dtteekxxi.css';
import '../../css/k/kt72i2bgx.css';
import '../../css/i/imb1_vbcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u62ew1eqb"/><path class="qy7v-tbpo"/><path class="dtteekxxi"/><path class="kt72i2bgx"/><path class="imb1_vbcb"/></g>`,
		"fallback": "fmicon:arrange-square-2-broken",
	});
}

export default Component;
