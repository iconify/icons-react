import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/t/ttdpxibyx.css';
import '../../css/g/g6ufl2-es.css';
import '../../css/c/c_cvvu0vo.css';
import '../../css/c/cs6_dfbed.css';
import '../../css/a/a4v-o5b7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="ttdpxibyx"/><path class="g6ufl2-es"/><path class="c_cvvu0vo"/><path class="cs6_dfbed"/><path class="a4v-o5b7h"/></g>`,
		"fallback": "fmicon:house-bulk",
	});
}

export default Component;
