import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sxmbu1bjf.css';
import '../../css/k/kdbv1yq_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sxmbu1bjf"/><path class="kdbv1yq_e"/></g>`,
		"fallback": "kubai-line:skip-back",
	});
}

export default Component;
