import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p082uxbxp.css';
import '../../css/a/ao71esbuy.css';
import '../../css/a/axd3ie84n.css';
import '../../css/i/i0syplbsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p082uxbxp"/><path class="ao71esbuy"/><path class="axd3ie84n"/><path class="i0syplbsp"/></g>`,
		"fallback": "kubai-line:align-horizontal-distribute-center",
	});
}

export default Component;
