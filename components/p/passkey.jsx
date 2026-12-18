import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yvgc87t_m.css';
import '../../css/x/x89k9_bro.css';
import '../../css/p/p_nim5bfy.css';
import '../../css/a/a6liw0bil.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yvgc87t_m"/><path class="x89k9_bro"/><path class="p_nim5bfy"/><path class="a6liw0bil"/></g>`,
		"fallback": "kubai-line:passkey",
	});
}

export default Component;
