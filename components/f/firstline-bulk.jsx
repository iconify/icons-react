import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/avpsljb6n.css';
import '../../css/z/zmja77h_a.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/t/tzlq30b-j.css';
import '../../css/v/vtmw2krhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="avpsljb6n"/><path class="zmja77h_a"/><path class="p5yhjj79m"/><path class="tzlq30b-j"/><path class="vtmw2krhv"/></g>`,
		"fallback": "fmicon:firstline-bulk",
	});
}

export default Component;
