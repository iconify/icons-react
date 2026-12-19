import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q244lhbwg.css';
import '../../css/e/eyf-4tb9x.css';
import '../../css/r/r-7vfe2by.css';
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
		"content": `<g class="hntgybcog"><path class="q244lhbwg"/><path class="eyf-4tb9x"/><path class="r-7vfe2by"/><path class="t-xn3wj9u"/><path class="yubxtab2m"/></g>`,
		"fallback": "fmicon:wallet-search-twotone",
	});
}

export default Component;
