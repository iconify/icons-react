import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n27-gfrij.css';
import '../../css/t/tla0wcbxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n27-gfrij"/><path class="tla0wcbxj"/></g>`,
		"fallback": "kubai-line:stretch-horizontal",
	});
}

export default Component;
