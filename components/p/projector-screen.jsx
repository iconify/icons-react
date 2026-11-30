import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zru7fxb3x.css';
import '../../css/t/t1vp70k8j.css';
import '../../css/t/tclky2f4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zru7fxb3x"/><path class="t1vp70k8j"/><path class="tclky2f4m"/></g>`,
		"fallback": "kubai-line:projector-screen",
	});
}

export default Component;
