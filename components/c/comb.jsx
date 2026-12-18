import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oo3a0abcj.css';
import '../../css/p/pt-jf4b7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oo3a0abcj"/><path class="pt-jf4b7k"/></g>`,
		"fallback": "kubai-line:comb",
	});
}

export default Component;
