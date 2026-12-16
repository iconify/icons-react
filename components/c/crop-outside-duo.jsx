import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r22w3hvjw.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/psxyxdb3a.css';
import '../../css/h/hyfp0p3mr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r22w3hvjw secondary"/><g class="dt0cm9dhy primary"><path class="psxyxdb3a"/><path class="hyfp0p3mr"/></g>`,
		"fallback": "iconaut:crop-outside-duo",
	});
}

export default Component;
