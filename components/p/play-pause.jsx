import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xkfyf0b-b.css';
import '../../css/f/fai1ntbnw.css';
import '../../css/x/xh6teq3mp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xkfyf0b-b"/><path class="fai1ntbnw"/><path class="xh6teq3mp"/></g>`,
		"fallback": "kubai-line:play-pause",
	});
}

export default Component;
