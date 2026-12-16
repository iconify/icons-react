import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cj4w7vp6a.css';
import '../../css/o/obojnqbxf.css';
import '../../css/j/j7ev9func.css';
import '../../css/y/y9mv460wt.css';
import '../../css/p/pft5enzrx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><circle class="cj4w7vp6a wm-k"/><circle class="obojnqbxf wm-k"/><circle class="j7ev9func wm-a"/><path class="wm-a y9mv460wt"/><path class="pft5enzrx wm-k"/></g>`,
		"fallback": "withicons:avatar-person-wheelchair-duo",
	});
}

export default Component;
