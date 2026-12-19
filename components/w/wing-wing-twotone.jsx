import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/zimicvbvp.css';
import '../../css/q/qsyu2eb1w.css';
import '../../css/h/he2dzd4fd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="zimicvbvp"/><path class="qsyu2eb1w"/><path class="he2dzd4fd"/></g>`,
		"fallback": "fmicon:wing-wing-twotone",
	});
}

export default Component;
