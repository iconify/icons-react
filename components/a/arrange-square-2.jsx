import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/u/u62ew1eqb.css';
import '../../css/q/qy7v-tbpo.css';
import '../../css/d/dtteekxxi.css';
import '../../css/k/kt72i2bgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="u62ew1eqb"/><path class="qy7v-tbpo"/><path class="dtteekxxi"/><path class="kt72i2bgx"/></g>`,
		"fallback": "fmicon:arrange-square-2",
	});
}

export default Component;
