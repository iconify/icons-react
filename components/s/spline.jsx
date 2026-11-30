import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/otg-rrbgx.css';
import '../../css/q/qflnn2bdr.css';
import '../../css/i/iga93-b3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="otg-rrbgx"/><path class="qflnn2bdr"/><path class="iga93-b3s"/></g>`,
		"fallback": "kubai-line:spline",
	});
}

export default Component;
