import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/c/c3qa5ubae.css';
import '../../css/m/m6qaki9jp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="c3qa5ubae"/><path class="m6qaki9jp"/></g>`,
		"fallback": "kubai-line:file-lock",
	});
}

export default Component;
