import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/ydxk0xbnk.css';
import '../../css/t/t713i9b9b.css';
import '../../css/o/oz6-7obsv.css';
import '../../css/f/fm6rnqb2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow ydxk0xbnk"/><path class="t713i9b9b wm-shadow"/><path class="oz6-7obsv"/><path class="fm6rnqb2m"/></g>`,
		"fallback": "withicons-brutal:audio-waveform",
	});
}

export default Component;
