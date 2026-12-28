import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lx14lnvlc.css';
import '../../css/b/bc9gl4bor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lx14lnvlc"/><path class="bc9gl4bor"/></g>`,
		"fallback": "vadivam:mail-plus",
	});
}

export default Component;
