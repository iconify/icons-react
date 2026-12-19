import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rd83c12tm.css';
import '../../css/n/n8a-tzbkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="rd83c12tm"/><path class="n8a-tzbkw"/></g>`,
		"fallback": "fmicon:ontology-ont-twotone",
	});
}

export default Component;
