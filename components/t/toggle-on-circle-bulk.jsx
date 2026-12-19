import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l5v_lx-jm.css';
import '../../css/i/iz1syqbpj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l5v_lx-jm"/><path class="iz1syqbpj"/></g>`,
		"fallback": "fmicon:toggle-on-circle-bulk",
	});
}

export default Component;
