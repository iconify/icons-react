import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x2c96uznl.css';
import '../../css/y/ystjx2bnq.css';
import '../../css/q/qhuelzbcf.css';
import '../../css/a/ax7u60q1e.css';
import '../../css/o/o-wij4pyx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x2c96uznl"/><path class="ystjx2bnq"/><path class="qhuelzbcf"/><path class="ax7u60q1e"/><path class="o-wij4pyx"/></g>`,
		"fallback": "fmicon:chart-business-broken",
	});
}

export default Component;
