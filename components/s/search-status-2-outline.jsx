import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fid5xwjrj.css';
import '../../css/b/b1p2-5z1c.css';
import '../../css/k/k3nid3p5x.css';
import '../../css/p/pu_mqvbnu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fid5xwjrj"/><path class="b1p2-5z1c"/><path class="k3nid3p5x"/><path class="pu_mqvbnu"/></g>`,
		"fallback": "fmicon:search-status-2-outline",
	});
}

export default Component;
