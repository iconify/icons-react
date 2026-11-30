import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f8dfejiid.css';
import '../../css/v/vj3k5ibor.css';
import '../../css/h/hl-gnrjdv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f8dfejiid"/><path class="vj3k5ibor"/><path class="hl-gnrjdv"/></g>`,
		"fallback": "kubai-line:type-square",
	});
}

export default Component;
