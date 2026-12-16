import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e6cmrgb0d.css';
import '../../css/x/xvfh829bm.css';
import '../../css/x/xhkm9ubts.css';
import '../../css/t/tbfnx9s-u.css';
import '../../css/b/bla7mrbzi.css';
import '../../css/h/h4sssef5z.css';
import '../../css/c/cb24xfb3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e6cmrgb0d wm-k"/><path class="wm-k xvfh829bm"/><circle class="wm-a xhkm9ubts"/><circle class="tbfnx9s-u wm-a"/><path class="bla7mrbzi"/><path class="h4sssef5z"/><path class="cb24xfb3h"/></g>`,
		"fallback": "withicons:avatar-monster-fluffy-duo",
	});
}

export default Component;
