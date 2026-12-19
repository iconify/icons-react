import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pydbh-b2j.css';
import '../../css/e/eejdtzbtg.css';
import '../../css/n/n9eynabba.css';
import '../../css/w/wvtaks09a.css';
import '../../css/q/qhuuo9y_c.css';
import '../../css/y/yuafjfo2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pydbh-b2j"/><path class="eejdtzbtg"/><path class="n9eynabba"/><path class="wvtaks09a"/><path class="qhuuo9y_c"/><path class="yuafjfo2y"/></g>`,
		"fallback": "fmicon:money-recive-broken",
	});
}

export default Component;
