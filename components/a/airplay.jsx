import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s-97qrs3h.css';
import '../../css/z/zr3rmabdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s-97qrs3h"/><path class="zr3rmabdr"/></g>`,
		"fallback": "kubai-line:airplay",
	});
}

export default Component;
