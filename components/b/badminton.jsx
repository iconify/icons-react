import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zb4a0nues.css';
import '../../css/j/jfpd9rb2i.css';
import '../../css/n/ngf5l5jnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zb4a0nues"/><path class="jfpd9rb2i"/><path class="ngf5l5jnr"/></g>`,
		"fallback": "kubai-line:badminton",
	});
}

export default Component;
