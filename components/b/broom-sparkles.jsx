import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a-n-q2t-m.css';
import '../../css/z/zbru_2bcc.css';
import '../../css/f/fz0jpnb3v.css';
import '../../css/n/n303pn0tv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a-n-q2t-m"/><path class="zbru_2bcc"/><path class="fz0jpnb3v"/><path class="n303pn0tv"/></g>`,
		"fallback": "kubai-line:broom-sparkles",
	});
}

export default Component;
