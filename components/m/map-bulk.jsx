import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e4hu91h_l.css';
import '../../css/i/ir8b14-af.css';
import '../../css/y/yzaejqbow.css';
import '../../css/x/xwcdulb9e.css';
import '../../css/n/n9fvuvbsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e4hu91h_l"/><path class="ir8b14-af"/><path class="yzaejqbow"/><path class="xwcdulb9e"/><path class="n9fvuvbsz"/></g>`,
		"fallback": "fmicon:map-bulk",
	});
}

export default Component;
