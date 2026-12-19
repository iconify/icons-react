import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gmgdzmbib.css';
import '../../css/a/ajkk6cw5u.css';
import '../../css/u/us7xg0tww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gmgdzmbib"/><path class="ajkk6cw5u"/><path class="us7xg0tww"/></g>`,
		"fallback": "fmicon:export-2-outline",
	});
}

export default Component;
