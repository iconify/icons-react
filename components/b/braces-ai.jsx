import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/koh0f9dpi.css';
import '../../css/d/dl69rnbct.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="koh0f9dpi"/><path class="dl69rnbct"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:braces-ai",
	});
}

export default Component;
