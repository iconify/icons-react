import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v7w3_jbig.css';
import '../../css/z/z5s73brul.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/d/dni0toimv.css';
import '../../css/c/c2qlwbbbv.css';
import '../../css/d/dhv1u5xhf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v7w3_jbig"/><path class="z5s73brul"/><path class="boz1ay-3b"/><path class="dni0toimv"/><path class="c2qlwbbbv"/><path class="dhv1u5xhf"/></g>`,
		"fallback": "kineticons:file-type-corner-duotone",
	});
}

export default Component;
