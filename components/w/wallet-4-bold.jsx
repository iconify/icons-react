import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwxvntbmd.css';
import '../../css/c/ckgyrccsq.css';
import '../../css/o/oh07w2taq.css';
import '../../css/h/hipk9ib2p.css';
import '../../css/y/yuko1ticp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cwxvntbmd"/><path class="ckgyrccsq"/><path class="oh07w2taq"/><path class="hipk9ib2p"/><path class="yuko1ticp"/></g>`,
		"fallback": "fmicon:wallet-4-bold",
	});
}

export default Component;
