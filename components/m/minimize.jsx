import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/crobx6zmi.css';
import '../../css/e/eenmv2btb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="crobx6zmi"/><path class="eenmv2btb"/></g>`,
		"fallback": "kubai-line:minimize",
	});
}

export default Component;
