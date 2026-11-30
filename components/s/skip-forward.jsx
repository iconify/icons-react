import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/n/ncvhriesr.css';
import '../../css/q/qg7-21t0n.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="ncvhriesr"/><path class="qg7-21t0n"/></g>`,
		"fallback": "kubai-duotone:skip-forward",
	});
}

export default Component;
