import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m1uunkbah.css';
import '../../css/q/qlyna6brx.css';
import '../../css/i/id87399vc.css';
import '../../css/e/eq-adsbtt.css';
import '../../css/w/wqnwdsbla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m1uunkbah"/><path class="qlyna6brx"/><path class="id87399vc"/><path class="eq-adsbtt"/><path class="wqnwdsbla"/></g>`,
		"fallback": "fmicon:truck-broken",
	});
}

export default Component;
