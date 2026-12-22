import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/up36jwb_m.css';
import '../../css/u/u9hxcl_5n.css';
import '../../css/u/uy9b_-b_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="up36jwb_m"/><path class="u9hxcl_5n"/><path class="uy9b_-b_e"/></g>`,
		"fallback": "kubai-line:search-x",
	});
}

export default Component;
