import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jm7g4tbqq.css';
import '../../css/i/i4jec-bzk.css';
import '../../css/e/egf5fbbpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jm7g4tbqq"/><path class="i4jec-bzk"/><path class="egf5fbbpy"/></g>`,
		"fallback": "fmicon:import-3-outline",
	});
}

export default Component;
