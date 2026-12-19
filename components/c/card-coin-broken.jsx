import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yiks8rbky.css';
import '../../css/m/mimpewifw.css';
import '../../css/r/r4jmg_7bi.css';
import '../../css/l/ll0mf6b8d.css';
import '../../css/c/c9bo22omp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yiks8rbky"/><path class="mimpewifw"/><path class="r4jmg_7bi"/><path class="ll0mf6b8d"/><path class="c9bo22omp"/></g>`,
		"fallback": "fmicon:card-coin-broken",
	});
}

export default Component;
