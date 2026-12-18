import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ot3_9wrpj.css';
import '../../css/n/n3n0ydboy.css';
import '../../css/e/ehcgcp95j.css';
import '../../css/f/f4e--y-zn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ot3_9wrpj"/><path class="n3n0ydboy"/><path class="ehcgcp95j"/><path class="f4e--y-zn"/></g>`,
		"fallback": "kubai-line:align-vertical-space-between",
	});
}

export default Component;
