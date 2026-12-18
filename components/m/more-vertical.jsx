import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w_iqdfbtn.css';
import '../../css/i/iphwh6h1s.css';
import '../../css/b/biv6w-6pn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w_iqdfbtn"/><path class="iphwh6h1s"/><path class="biv6w-6pn"/></g>`,
		"fallback": "kubai-line:more-vertical",
	});
}

export default Component;
