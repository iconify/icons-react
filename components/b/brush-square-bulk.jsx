import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bky1k3b6d.css';
import '../../css/p/plisy6bhg.css';
import '../../css/p/pv_xfzfpd.css';
import '../../css/u/uoef0ib7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bky1k3b6d"/><path class="plisy6bhg"/><path class="pv_xfzfpd"/><path class="uoef0ib7i"/></g>`,
		"fallback": "fmicon:brush-square-bulk",
	});
}

export default Component;
