import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l9040nbjr.css';
import '../../css/z/z1z_ftban.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l9040nbjr"/><path class="z1z_ftban"/></g>`,
		"fallback": "vadivam:warehouse",
	});
}

export default Component;
