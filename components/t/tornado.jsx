import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rdflsrjmm.css';
import '../../css/s/sntxpjb_d.css';
import '../../css/q/q01vpmb_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rdflsrjmm"/><path class="sntxpjb_d wm-a"/><circle class="q01vpmb_g wm-a"/></g>`,
		"fallback": "withicons:tornado",
	});
}

export default Component;
