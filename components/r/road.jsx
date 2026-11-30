import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/inbir-b3w.css';
import '../../css/i/ii12zcbkj.css';
import '../../css/l/l-s43hbir.css';
import '../../css/o/o1qtv31ld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="inbir-b3w"/><path class="ii12zcbkj"/><path class="l-s43hbir"/><path class="o1qtv31ld"/></g>`,
		"fallback": "kubai-line:road",
	});
}

export default Component;
