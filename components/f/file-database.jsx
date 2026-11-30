import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s7v1wibpe.css';
import '../../css/w/w8bc_0btt.css';
import '../../css/t/tec9r5u5n.css';
import '../../css/k/klaulnsye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s7v1wibpe"/><path class="w8bc_0btt"/><path class="tec9r5u5n"/><path class="klaulnsye"/></g>`,
		"fallback": "kubai-line:file-database",
	});
}

export default Component;
