import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/ziaf2_ahm.css';
import '../../css/o/ogl8thbkd.css';
import '../../css/k/kqntdubhj.css';
import '../../css/i/i5z0z5bdf.css';
import '../../css/f/fwgmdib4c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ziaf2_ahm"/><path class="ogl8thbkd"/><path class="kqntdubhj"/><path class="i5z0z5bdf"/><path class="fwgmdib4c"/></g>`,
		"fallback": "kineticons:align-start-vertical-filled",
	});
}

export default Component;
