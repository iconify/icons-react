import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k503qxfxy.css';
import '../../css/a/ad03o1t6o.css';
import '../../css/j/j8ivzdbyv.css';
import '../../css/y/yjrmktboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k503qxfxy"/><path class="ad03o1t6o"/><path class="j8ivzdbyv"/><path class="yjrmktboi"/></g>`,
		"fallback": "kubai-line:clock-check",
	});
}

export default Component;
