import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bv77nnbnc.css';
import '../../css/h/hq316h4ht.css';
import '../../css/m/muj6r6b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bv77nnbnc"/><path class="hq316h4ht"/><path class="muj6r6b8x"/></g>`,
		"fallback": "kubai-line:book-check",
	});
}

export default Component;
