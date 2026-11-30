import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w30678opo.css';
import '../../css/x/xuf_i1h8l.css';
import '../../css/h/hk7iusfqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w30678opo"/><path class="xuf_i1h8l"/><path class="hk7iusfqv"/></g>`,
		"fallback": "kubai-line:mail-x",
	});
}

export default Component;
