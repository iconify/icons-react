import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q7t46zbrx.css';
import '../../css/h/hg1zzbccj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q7t46zbrx"/><path class="hg1zzbccj"/></g>`,
		"fallback": "fmicon:bookmark-2-outline",
	});
}

export default Component;
