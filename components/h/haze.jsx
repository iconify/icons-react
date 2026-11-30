import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r4d8tabxm.css';
import '../../css/n/nydwdbbed.css';
import '../../css/y/yldu7fjhx.css';
import '../../css/i/iwwi_ln9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r4d8tabxm"/><path class="nydwdbbed"/><path class="yldu7fjhx"/><path class="iwwi_ln9t"/></g>`,
		"fallback": "kubai-line:haze",
	});
}

export default Component;
