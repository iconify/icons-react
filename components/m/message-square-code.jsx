import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fz2yndu4w.css';
import '../../css/n/naiwx4gln.css';
import '../../css/a/a-d4prb4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fz2yndu4w"/><path class="naiwx4gln"/><path class="a-d4prb4x"/></g>`,
		"fallback": "kubai-line:message-square-code",
	});
}

export default Component;
