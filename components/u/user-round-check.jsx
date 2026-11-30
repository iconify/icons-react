import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k503qxfxy.css';
import '../../css/o/o-lrzi39s.css';
import '../../css/i/itibb5bhl.css';
import '../../css/y/yjrmktboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k503qxfxy"/><path class="o-lrzi39s"/><path class="itibb5bhl"/><path class="yjrmktboi"/></g>`,
		"fallback": "kubai-line:user-round-check",
	});
}

export default Component;
