import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qtczwnbce.css';
import '../../css/s/s_iocd75g.css';
import '../../css/j/jmdsambvg.css';
import '../../css/h/hodycccvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="qtczwnbce wm-shadow"/><path class="s_iocd75g wm-shadow"/><path class="jmdsambvg"/><path class="hodycccvs"/></g>`,
		"fallback": "withicons-brutal:arrow-right-left",
	});
}

export default Component;
