import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g6cd-1bvt.css';
import '../../css/t/t9wlfc_sf.css';
import '../../css/p/ps-6egowf.css';
import '../../css/p/pu_mqvbnu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g6cd-1bvt"/><path class="t9wlfc_sf"/><path class="ps-6egowf"/><path class="pu_mqvbnu"/></g>`,
		"fallback": "fmicon:search-zoom-in-2-outline",
	});
}

export default Component;
