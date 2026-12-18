import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cg_j_mb8s.css';
import '../../css/j/j42hk6c0u.css';
import '../../css/k/kpbn9-vxt.css';
import '../../css/o/oboa994cp.css';
import '../../css/j/jie627b7d.css';
import '../../css/k/krvuz7blg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cg_j_mb8s"/><path class="j42hk6c0u"/><path class="kpbn9-vxt"/><path class="oboa994cp"/><path class="jie627b7d"/><path class="krvuz7blg"/></g>`,
		"fallback": "biskit:calendar-search",
	});
}

export default Component;
