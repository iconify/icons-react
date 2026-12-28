import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hd2k09bzs.css';
import '../../css/o/oldcmcbyr.css';
import '../../css/a/ab6vqkbtp.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hd2k09bzs"/><path class="oldcmcbyr"/><path class="ab6vqkbtp"/><path class="jpu8wybpy"/></g>`,
		"fallback": "kubai-line:eraser-ai",
	});
}

export default Component;
