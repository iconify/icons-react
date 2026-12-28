import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hnk_ymb2p.css';
import '../../css/c/ccof22o6x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hnk_ymb2p"/><path class="ccof22o6x"/></g>`,
		"fallback": "vadivam:file-lock",
	});
}

export default Component;
