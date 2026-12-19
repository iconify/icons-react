import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e6-g3fbki.css';
import '../../css/i/i125ewlen.css';
import '../../css/l/lonia86hj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e6-g3fbki"/><path class="i125ewlen"/><path class="lonia86hj"/></g>`,
		"fallback": "fmicon:speaker-bulk",
	});
}

export default Component;
