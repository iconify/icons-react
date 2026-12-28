import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r-z81hb7e.css';
import '../../css/j/jx2jgrflb.css';
import '../../css/c/cpaqz2boj.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r-z81hb7e"/><path class="jx2jgrflb"/><path class="cpaqz2boj"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:binary-ai",
	});
}

export default Component;
