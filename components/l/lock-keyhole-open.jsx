import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/twtsrwa9x.css';
import '../../css/y/yw9o8msxl.css';
import '../../css/z/z4g-_4bbr.css';
import '../../css/r/rkmagf4fq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="twtsrwa9x"/><path class="yw9o8msxl"/><path class="z4g-_4bbr"/><path class="rkmagf4fq"/></g>`,
		"fallback": "kubai-line:lock-keyhole-open",
	});
}

export default Component;
