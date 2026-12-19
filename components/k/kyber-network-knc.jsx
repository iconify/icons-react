import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/z8tghtbeo.css';
import '../../css/g/gbe94dbeu.css';
import '../../css/j/j5olosbog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="z8tghtbeo"/><path class="gbe94dbeu"/><path class="j5olosbog"/></g>`,
		"fallback": "fmicon:kyber-network-knc",
	});
}

export default Component;
