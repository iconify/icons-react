import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/gpbq6hvcw.css';
import '../../css/f/fdt2qht6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="gpbq6hvcw"/><path class="fdt2qht6j"/></g>`,
		"fallback": "fmicon:directbox-default-twotone",
	});
}

export default Component;
