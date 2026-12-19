import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k8i5-_b1f.css';
import '../../css/v/v-za19bzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k8i5-_b1f"/><path class="v-za19bzd"/></g>`,
		"fallback": "fmicon:monero-xmr-bold",
	});
}

export default Component;
