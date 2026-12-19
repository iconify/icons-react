import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/swuojqbdn.css';
import '../../css/z/z-p267w1r.css';
import '../../css/y/yiks8rbky.css';
import '../../css/j/jho_vmboj.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="swuojqbdn"/><path class="z-p267w1r"/><path class="yiks8rbky"/><path class="jho_vmboj"/><path class="dmnwtybho"/><path class="jkpt-f00q"/></g>`,
		"fallback": "fmicon:convert-card-twotone",
	});
}

export default Component;
