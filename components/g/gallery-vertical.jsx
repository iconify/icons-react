import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q5wbgxkgw.css';
import '../../css/i/iry9ck4th.css';
import '../../css/p/pb-ggwbdw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q5wbgxkgw"/><path class="iry9ck4th"/><path class="pb-ggwbdw"/></g>`,
		"fallback": "kubai-line:gallery-vertical",
	});
}

export default Component;
