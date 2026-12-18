import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/u/uu_t2tbpt.css';
import '../../css/n/nexhjzbrn.css';
import '../../css/s/sqyuicbar.css';
import '../../css/u/uvnn6cb7s.css';
import '../../css/r/r67bnxbko.css';
import '../../css/c/cdlustb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ciskmib3d"/><path class="uu_t2tbpt"/><path class="nexhjzbrn"/><path class="sqyuicbar"/><path class="uvnn6cb7s"/><path class="r67bnxbko"/><path class="cdlustb4g"/></g>`,
		"fallback": "biskit:donut",
	});
}

export default Component;
