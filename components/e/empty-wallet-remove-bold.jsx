import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qp-vj2bnc.css';
import '../../css/e/ehg3g85bn.css';
import '../../css/m/me-ohrbgi.css';
import '../../css/k/k566qmb4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qp-vj2bnc"/><path class="ehg3g85bn"/><path class="me-ohrbgi"/><path class="k566qmb4f"/></g>`,
		"fallback": "fmicon:empty-wallet-remove-bold",
	});
}

export default Component;
