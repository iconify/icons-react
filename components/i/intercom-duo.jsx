import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fwg62l2vg.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iytcvwbwg.css';
import '../../css/i/in2891tur.css';
import '../../css/t/tirf0kt8u.css';
import '../../css/b/b-130br5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fwg62l2vg secondary"/><g class="dt0cm9dhy primary"><path class="iytcvwbwg"/><path class="in2891tur"/><path class="tirf0kt8u"/><path class="b-130br5q"/></g>`,
		"fallback": "iconaut:intercom-duo",
	});
}

export default Component;
