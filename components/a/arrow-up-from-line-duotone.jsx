import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gq7ekvq9q.css';
import '../../css/p/p8je66b4a.css';
import '../../css/t/tc5jo_b9u.css';
import '../../css/p/prckr-bzl.css';
import '../../css/v/vc1mckb3d.css';
import '../../css/q/qik8460ao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gq7ekvq9q"/><path class="p8je66b4a"/><path class="tc5jo_b9u"/><path class="prckr-bzl"/><path class="vc1mckb3d"/><path class="qik8460ao"/></g>`,
		"fallback": "kineticons:arrow-up-from-line-duotone",
	});
}

export default Component;
