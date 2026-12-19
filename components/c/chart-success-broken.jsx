import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-2g2_bvn.css';
import '../../css/x/x2c96uznl.css';
import '../../css/a/ax7u60q1e.css';
import '../../css/u/utdb8_bzs.css';
import '../../css/b/bfx8flbhj.css';
import '../../css/i/i9qngr3lx.css';
import '../../css/n/n2fe_2twb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b-2g2_bvn"/><path class="b-2g2_bvn"/><path class="x2c96uznl"/><path class="ax7u60q1e"/><path class="utdb8_bzs"/><path class="bfx8flbhj"/><path class="i9qngr3lx"/><path class="n2fe_2twb"/></g>`,
		"fallback": "fmicon:chart-success-broken",
	});
}

export default Component;
