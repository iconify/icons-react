import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tth3z9bhk.css';
import '../../css/h/hhkvcfmqp.css';
import '../../css/l/l9o15-b6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tth3z9bhk"/><path class="hhkvcfmqp"/><path class="l9o15-b6r"/></g>`,
		"fallback": "fmicon:trello-bulk",
	});
}

export default Component;
