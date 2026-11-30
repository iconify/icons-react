import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zru7fxb3x.css';
import '../../css/l/lcn_pt72x.css';
import '../../css/d/dhxutmu3e.css';
import '../../css/k/k4etqi1bo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zru7fxb3x"/><path class="lcn_pt72x"/><path class="dhxutmu3e"/><path class="k4etqi1bo"/></g>`,
		"fallback": "kubai-line:smoke-detector",
	});
}

export default Component;
