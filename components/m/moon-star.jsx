import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n_ll38b0x.css';
import '../../css/o/oerauc7ne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="n_ll38b0x"/><path class="oerauc7ne"/></g>`,
		"fallback": "kubai-line:moon-star",
	});
}

export default Component;
