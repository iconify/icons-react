import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-wij4pyx.css';
import '../../css/h/hoq1ztbby.css';
import '../../css/y/y0zi_f5uh.css';
import '../../css/t/tjgedthxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o-wij4pyx"/><path class="hoq1ztbby"/><path class="y0zi_f5uh"/><path class="tjgedthxf"/></g>`,
		"fallback": "fmicon:trend-down-broken",
	});
}

export default Component;
