import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qadnnsk5f.css';
import '../../css/z/zjps7x0vd.css';
import '../../css/x/xgd-yeifr.css';
import '../../css/c/cbefre5ni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qadnnsk5f"/><path class="zjps7x0vd"/><path class="xgd-yeifr"/><path class="cbefre5ni"/></g>`,
		"fallback": "fmicon:colors-square-broken",
	});
}

export default Component;
