import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/k0mdixj4g.css';
import '../../css/p/p1p-8k1wo.css';
import '../../css/q/q1skvccox.css';
import '../../css/z/zsa7h9bau.css';
import '../../css/c/cte2d2bzt.css';
import '../../css/r/rs2iggm_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="k0mdixj4g wm-shadow"/><path class="p1p-8k1wo"/><path class="q1skvccox"/><path class="zsa7h9bau"/><path class="cte2d2bzt"/><path class="rs2iggm_n"/></g>`,
		"fallback": "withicons-retro:bluetooth-connected",
	});
}

export default Component;
