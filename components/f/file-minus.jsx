import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h8olw7b1b.css';
import '../../css/v/vft0ptgll.css';
import '../../css/c/c48ahdn6d.css';
import '../../css/x/xo2t0-a6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h8olw7b1b"/><path class="vft0ptgll"/><path class="c48ahdn6d"/><path class="xo2t0-a6w"/></g>`,
		"fallback": "kubai-line:file-minus",
	});
}

export default Component;
