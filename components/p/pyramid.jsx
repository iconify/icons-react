import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j696g_zgg.css';
import '../../css/u/u45_4k2qc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j696g_zgg"/><path class="u45_4k2qc"/></g>`,
		"fallback": "kubai-line:pyramid",
	});
}

export default Component;
