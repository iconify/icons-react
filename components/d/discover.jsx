import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/h2skaibbr.css';
import '../../css/k/kag7sob_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="h2skaibbr"/><path class="kag7sob_w"/></g>`,
		"fallback": "biskit:discover",
	});
}

export default Component;
