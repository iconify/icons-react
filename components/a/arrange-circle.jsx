import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dtteekxxi.css';
import '../../css/k/kt72i2bgx.css';
import '../../css/u/u62ew1eqb.css';
import '../../css/f/fn2q7ybcc.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dtteekxxi"/><path class="kt72i2bgx"/><path class="u62ew1eqb"/><path class="fn2q7ybcc"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:arrange-circle",
	});
}

export default Component;
