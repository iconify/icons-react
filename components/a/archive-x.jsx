import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/idsyzzsnr.css';
import '../../css/x/xcjy6qbvj.css';
import '../../css/q/qvy39sbvo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="idsyzzsnr"/><path class="xcjy6qbvj"/><path class="qvy39sbvo"/></g>`,
		"fallback": "kubai-line:archive-x",
	});
}

export default Component;
