import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qu6zts1mf.css';
import '../../css/o/onfs3vbro.css';
import '../../css/z/zk85zfrxx.css';
import '../../css/t/teh101yrp.css';
import '../../css/n/nqfeahbcf.css';
import '../../css/u/uy4j0qbsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qu6zts1mf"/><path class="onfs3vbro"/><path class="zk85zfrxx"/><path class="teh101yrp"/><path class="nqfeahbcf"/><path class="uy4j0qbsj"/></g>`,
		"fallback": "kineticons:fish-off-duotone",
	});
}

export default Component;
