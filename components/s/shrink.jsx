import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d4d-ibbsp.css';
import '../../css/d/dttt_pbuq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d4d-ibbsp"/><path class="dttt_pbuq"/></g>`,
		"fallback": "kubai-line:shrink",
	});
}

export default Component;
