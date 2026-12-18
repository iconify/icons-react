import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uxdq_0bft.css';
import '../../css/k/kpvjm24jz.css';
import '../../css/z/ziv5gkuqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="uxdq_0bft"/><path class="kpvjm24jz"/><path class="ziv5gkuqg"/></g>`,
		"fallback": "kubai-line:person-waving",
	});
}

export default Component;
