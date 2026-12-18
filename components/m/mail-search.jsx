import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jmu2uebif.css';
import '../../css/p/pnsb4zi6b.css';
import '../../css/u/ubxyfdo_h.css';
import '../../css/i/ien68ob8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jmu2uebif"/><path class="pnsb4zi6b"/><path class="ubxyfdo_h"/><path class="ien68ob8u"/></g>`,
		"fallback": "kubai-line:mail-search",
	});
}

export default Component;
