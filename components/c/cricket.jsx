import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/c/c3237s2cq.css';
import '../../css/f/fi1kl6l9d.css';
import '../../css/b/b0dri8g5b.css';
import '../../css/g/g8kd5bbwc.css';
import '../../css/x/xu41_nbfa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="c3237s2cq"/><path class="fi1kl6l9d wm-shine"/><path class="b0dri8g5b wm-k"/><path class="g8kd5bbwc wm-a"/><path class="wm-deco xu41_nbfa"/></g>`,
		"fallback": "withicons-kawaii:cricket",
	});
}

export default Component;
