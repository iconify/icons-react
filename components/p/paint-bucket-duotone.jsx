import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ebodq_02d.css';
import '../../css/y/yg9dkcbod.css';
import '../../css/z/zboeiybol.css';
import '../../css/p/pc22opd4c.css';
import '../../css/i/ixdhhqg5a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ebodq_02d"/><path class="yg9dkcbod"/><path class="zboeiybol"/><path class="pc22opd4c"/><path class="yg9dkcbod"/><path class="ixdhhqg5a"/></g>`,
		"fallback": "kineticons:paint-bucket-duotone",
	});
}

export default Component;
