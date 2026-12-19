import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lv6cdvbnp.css';
import '../../css/i/id36ogb9g.css';
import '../../css/i/i7r3nlbwg.css';
import '../../css/g/gz_am7bvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="lv6cdvbnp"/><path class="id36ogb9g"/><path class="i7r3nlbwg"/><path class="gz_am7bvq"/></g>`,
		"fallback": "fmicon:plug-bold",
	});
}

export default Component;
