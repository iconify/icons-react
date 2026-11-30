import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zotb_0j-s.css';
import '../../css/q/q4l6am6yl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zotb_0j-s"/><path class="q4l6am6yl"/></g>`,
		"fallback": "kubai-line:trending-up",
	});
}

export default Component;
