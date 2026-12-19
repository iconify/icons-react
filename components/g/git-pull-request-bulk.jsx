import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/ipzejuxrp.css';
import '../../css/k/k7zt25_qs.css';
import '../../css/m/mwnrlubap.css';
import '../../css/q/qrb6myvjm.css';
import '../../css/d/dnyrcdcte.css';
import '../../css/g/gqgesrb7o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><g class="n52mgrb1s"><path class="ipzejuxrp"/><path class="k7zt25_qs"/><path class="mwnrlubap"/></g><path class="qrb6myvjm"/><path class="dnyrcdcte"/><path class="gqgesrb7o"/></g>`,
		"fallback": "fmicon:git-pull-request-bulk",
	});
}

export default Component;
