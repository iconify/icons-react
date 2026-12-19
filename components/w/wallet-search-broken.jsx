import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q244lhbwg.css';
import '../../css/d/du20f4bzh.css';
import '../../css/n/nlfqqub6j.css';
import '../../css/t/t-xn3wj9u.css';
import '../../css/y/yubxtab2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q244lhbwg"/><path class="du20f4bzh"/><path class="nlfqqub6j"/><path class="t-xn3wj9u"/><path class="yubxtab2m"/></g>`,
		"fallback": "fmicon:wallet-search-broken",
	});
}

export default Component;
