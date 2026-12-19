import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/l/lvmntzn2o.css';
import '../../css/h/h9ev4-7eu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><path class="lvmntzn2o"/><path class="h9ev4-7eu"/></g>`,
		"fallback": "fmicon:maker-mkr-twotone",
	});
}

export default Component;
