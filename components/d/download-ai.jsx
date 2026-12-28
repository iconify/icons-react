import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m-2tsxb2u.css';
import '../../css/d/d596m6b7z.css';
import '../../css/a/a-wa267lc.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m-2tsxb2u"/><path class="d596m6b7z"/><path class="a-wa267lc"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:download-ai",
	});
}

export default Component;
