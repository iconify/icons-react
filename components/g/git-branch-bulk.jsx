import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/ipzejuxrp.css';
import '../../css/k/k7zt25_qs.css';
import '../../css/g/gclu2-bdk.css';
import '../../css/q/qrb6myvjm.css';
import '../../css/w/wy7p0vbal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><g class="n52mgrb1s"><path class="ipzejuxrp"/><path class="k7zt25_qs"/><path class="gclu2-bdk"/></g><path class="qrb6myvjm"/><path class="wy7p0vbal"/></g>`,
		"fallback": "fmicon:git-branch-bulk",
	});
}

export default Component;
