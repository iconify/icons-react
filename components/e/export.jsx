import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rrgyzkb_f.css';
import '../../css/y/ygl_wbbxs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rrgyzkb_f"/><path class="ygl_wbbxs"/></g>`,
		"fallback": "kubai-line:export",
	});
}

export default Component;
