import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-wij4pyx.css';
import '../../css/f/f4x0u7bdu.css';
import '../../css/p/p01fs-bhe.css';
import '../../css/z/zgnc8vwkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o-wij4pyx"/><path class="f4x0u7bdu"/><path class="p01fs-bhe"/><path class="zgnc8vwkq"/></g>`,
		"fallback": "fmicon:trend-up-broken",
	});
}

export default Component;
