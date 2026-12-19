import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rghgx3b9g.css';
import '../../css/o/omscebbio.css';
import '../../css/h/hg4g2sbfz.css';
import '../../css/z/zjkjocgki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rghgx3b9g"/><path class="omscebbio"/><path class="hg4g2sbfz"/><path class="zjkjocgki"/></g>`,
		"fallback": "fmicon:filter-add-outline",
	});
}

export default Component;
