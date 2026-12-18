import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cif43ujxv.css';
import '../../css/e/e3667lb-k.css';
import '../../css/y/ya4uwebtg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cif43ujxv"/><path class="e3667lb-k"/><path class="ya4uwebtg"/></g>`,
		"fallback": "kubai-line:file-stack",
	});
}

export default Component;
