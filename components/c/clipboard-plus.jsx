import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w_1ejrb8j.css';
import '../../css/b/box8bhbio.css';
import '../../css/n/nbi706b_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w_1ejrb8j"/><path class="box8bhbio"/><path class="nbi706b_v"/></g>`,
		"fallback": "kubai-line:clipboard-plus",
	});
}

export default Component;
