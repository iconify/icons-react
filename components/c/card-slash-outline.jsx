import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/arbt9bcul.css';
import '../../css/l/lg3em62uj.css';
import '../../css/q/qslx2j3ed.css';
import '../../css/d/d_nv9o2kr.css';
import '../../css/k/kq1fkdbrx.css';
import '../../css/c/cir84wb_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="arbt9bcul"/><path class="lg3em62uj"/><path class="qslx2j3ed"/><path class="d_nv9o2kr"/><path class="kq1fkdbrx"/><path class="cir84wb_f"/></g>`,
		"fallback": "fmicon:card-slash-outline",
	});
}

export default Component;
