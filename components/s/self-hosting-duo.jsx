import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hsfgctoly.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u36big2va.css';
import '../../css/u/uinohok0v.css';
import '../../css/h/h4nr7jkhi.css';
import '../../css/f/frznwwf9h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hsfgctoly secondary"/><g class="dt0cm9dhy primary"><path class="u36big2va"/><path class="uinohok0v"/><path class="h4nr7jkhi"/><path class="frznwwf9h"/></g>`,
		"fallback": "iconaut:self-hosting-duo",
	});
}

export default Component;
