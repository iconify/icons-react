import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tv3xr3btm.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qtudatdba.css';
import '../../css/a/a8ik5805b.css';
import '../../css/q/qb6x5duor.css';
import '../../css/f/fshr-fels.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary tv3xr3btm"/><g class="dt0cm9dhy primary"><path class="qtudatdba"/><path class="a8ik5805b"/><path class="qb6x5duor"/><path class="fshr-fels"/></g>`,
		"fallback": "iconaut:android-duo",
	});
}

export default Component;
