import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j9zrskbsl.css';
import '../../css/h/hj9s3ackq.css';
import '../../css/u/u2methzip.css';
import '../../css/z/z4-d34bjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j9zrskbsl"/><path class="hj9s3ackq"/><path class="u2methzip"/><path class="z4-d34bjl"/></g>`,
		"fallback": "fmicon:chrome-bold",
	});
}

export default Component;
