import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z9foj0s3t.css';
import '../../css/c/cj573-bpz.css';
import '../../css/p/pf19-ggrx.css';
import '../../css/w/wdgva276w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z9foj0s3t"/><path class="cj573-bpz"/><path class="pf19-ggrx"/><path class="wdgva276w"/></g>`,
		"fallback": "fmicon:discount-circle-broken",
	});
}

export default Component;
