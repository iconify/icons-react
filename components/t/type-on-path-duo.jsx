import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y45dbcblq.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h0j22hbdp.css';
import '../../css/e/efo6l1bxv.css';
import '../../css/a/a3lcwhy9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary y45dbcblq"/><g class="dt0cm9dhy primary"><path class="h0j22hbdp"/><path class="efo6l1bxv"/><path class="a3lcwhy9p"/></g>`,
		"fallback": "iconaut:type-on-path-duo",
	});
}

export default Component;
