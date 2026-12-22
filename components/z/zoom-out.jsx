import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/up36jwb_m.css';
import '../../css/u/u9hxcl_5n.css';
import '../../css/x/x6cnnzb0v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="up36jwb_m"/><path class="u9hxcl_5n"/><path class="x6cnnzb0v"/></g>`,
		"fallback": "kubai-line:zoom-out",
	});
}

export default Component;
