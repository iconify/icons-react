import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/ombcfwb7x.css';
import '../../css/z/zgqld3bty.css';
import '../../css/j/j54id0-dh.css';
import '../../css/d/dbux5obow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ombcfwb7x"/><path class="zgqld3bty"/><path class="j54id0-dh"/><path class="dbux5obow"/></g>`,
		"fallback": "fmicon:polyswarm-nct-twotone",
	});
}

export default Component;
