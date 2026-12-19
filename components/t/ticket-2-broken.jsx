import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xj_rm1i2c.css';
import '../../css/u/u-swucced.css';
import '../../css/c/cglpky5rh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xj_rm1i2c"/><path class="u-swucced"/><path class="cglpky5rh"/></g>`,
		"fallback": "fmicon:ticket-2-broken",
	});
}

export default Component;
