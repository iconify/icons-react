import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/q/qoiw5mb4k.css';
import '../../css/c/cg2b5cc6t.css';
import '../../css/o/oc48atbgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="qoiw5mb4k"/><path class="cg2b5cc6t"/><path class="oc48atbgu"/></g>`,
		"fallback": "hugeicons:mail-love-01",
	});
}

export default Component;
