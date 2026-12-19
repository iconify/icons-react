import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/swuojqbdn.css';
import '../../css/z/z-p267w1r.css';
import '../../css/y/yiks8rbky.css';
import '../../css/j/jho_vmboj.css';
import '../../css/r/r4jmg_7bi.css';
import '../../css/l/ll0mf6b8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="swuojqbdn"/><path class="z-p267w1r"/><path class="yiks8rbky"/><path class="jho_vmboj"/><path class="r4jmg_7bi"/><path class="ll0mf6b8d"/></g>`,
		"fallback": "fmicon:convert-card",
	});
}

export default Component;
