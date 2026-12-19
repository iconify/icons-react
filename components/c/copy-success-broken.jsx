import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a6ml_w6ex.css';
import '../../css/w/waawfgbch.css';
import '../../css/t/twtcwdbwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a6ml_w6ex"/><path class="waawfgbch"/><path class="twtcwdbwm"/></g>`,
		"fallback": "fmicon:copy-success-broken",
	});
}

export default Component;
