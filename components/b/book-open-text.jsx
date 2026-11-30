import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s996aybjd.css';
import '../../css/o/ordi57bto.css';
import '../../css/h/hmg5v8ffn.css';
import '../../css/y/yebckt3tv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s996aybjd"/><path class="ordi57bto"/><path class="hmg5v8ffn"/><path class="yebckt3tv"/></g>`,
		"fallback": "kubai-line:book-open-text",
	});
}

export default Component;
