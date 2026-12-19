import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sps7gybgs.css';
import '../../css/a/al369cbbk.css';
import '../../css/e/e_tr3kbbu.css';
import '../../css/r/r2d2aqe9x.css';
import '../../css/a/azw8_1b5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sps7gybgs"/><path class="al369cbbk"/><path class="e_tr3kbbu"/><path class="r2d2aqe9x"/><path class="azw8_1b5r"/></g>`,
		"fallback": "fmicon:play-cricle-outline",
	});
}

export default Component;
