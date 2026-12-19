import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/gpbq6hvcw.css';
import '../../css/d/do_k4_wei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="gpbq6hvcw"/><path class="do_k4_wei"/></g>`,
		"fallback": "fmicon:directbox-default",
	});
}

export default Component;
