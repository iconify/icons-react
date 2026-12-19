import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/ruxu-8b3i.css';
import '../../css/r/r6q4tubwr.css';
import '../../css/n/ncsej8ept.css';
import '../../css/m/mrsdabjuk.css';
import '../../css/i/i58vyeb_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ruxu-8b3i"/><path class="r6q4tubwr"/><path class="ncsej8ept"/><path class="mrsdabjuk"/><path class="i58vyeb_g"/></g>`,
		"fallback": "fmicon:microphone-slash-2-bulk",
	});
}

export default Component;
