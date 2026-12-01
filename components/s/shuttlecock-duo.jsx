import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jxoiozbwd.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xuc3pbbar.css';
import '../../css/o/oe53t1v0c.css';
import '../../css/l/l8ao4lz0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jxoiozbwd secondary"/><g class="dt0cm9dhy primary"><path class="xuc3pbbar"/><path class="oe53t1v0c"/><path class="l8ao4lz0b"/></g>`,
		"fallback": "iconaut:shuttlecock-duo",
	});
}

export default Component;
