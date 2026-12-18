import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j70askbbw.css';
import '../../css/w/weddopsmh.css';
import '../../css/h/hiq_q4b5k.css';
import '../../css/p/pxhctubse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j70askbbw"/><path class="weddopsmh"/><path class="hiq_q4b5k"/><path class="pxhctubse"/></g>`,
		"fallback": "kubai-line:bookshelf",
	});
}

export default Component;
