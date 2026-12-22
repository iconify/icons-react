import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vlm25rlqo.css';
import '../../css/l/lbm_6ybdb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vlm25rlqo"/><path class="lbm_6ybdb"/></g>`,
		"fallback": "kubai-line:subscript",
	});
}

export default Component;
