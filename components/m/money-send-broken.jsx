import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pydbh-b2j.css';
import '../../css/e/eejdtzbtg.css';
import '../../css/q/qhuuo9y_c.css';
import '../../css/y/yuafjfo2y.css';
import '../../css/t/t06n-6bpb.css';
import '../../css/r/r0t3nyc4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pydbh-b2j"/><path class="eejdtzbtg"/><path class="qhuuo9y_c"/><path class="yuafjfo2y"/><path class="t06n-6bpb"/><path class="r0t3nyc4v"/></g>`,
		"fallback": "fmicon:money-send-broken",
	});
}

export default Component;
