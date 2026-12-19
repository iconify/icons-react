import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x21gsdbdj.css';
import '../../css/w/wffzbhbyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x21gsdbdj"/><path class="wffzbhbyq"/></g>`,
		"fallback": "fmicon:youtube-bulk",
	});
}

export default Component;
