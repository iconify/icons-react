import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/e/evedbgrrd.css';
import '../../css/w/w97lm6kqz.css';
import '../../css/u/uujj8oblf.css';
import '../../css/x/xcupeab0b.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="evedbgrrd"/><path class="w97lm6kqz wm-k"/><path class="uujj8oblf wm-a"/><path class="wm-s xcupeab0b"/><path class="klzcy0ogc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:champagne-toast",
	});
}

export default Component;
