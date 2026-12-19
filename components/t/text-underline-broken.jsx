import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nhazehttu.css';
import '../../css/u/ug-n6obgo.css';
import '../../css/o/o103l9utr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nhazehttu"/><path class="ug-n6obgo"/><path class="o103l9utr"/></g>`,
		"fallback": "fmicon:text-underline-broken",
	});
}

export default Component;
