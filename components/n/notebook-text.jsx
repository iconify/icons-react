import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o73zni5xg.css';
import '../../css/j/jle-35tdx.css';
import '../../css/d/doj9s1bpw.css';
import '../../css/u/uip49190k.css';
import '../../css/g/g8u14obqh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o73zni5xg"/><path class="jle-35tdx"/><path class="doj9s1bpw"/><path class="uip49190k"/><path class="g8u14obqh"/></g>`,
		"fallback": "kubai-line:notebook-text",
	});
}

export default Component;
