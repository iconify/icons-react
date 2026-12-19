import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rkken_pys.css';
import '../../css/k/k1-zl-d6i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="rkken_pys"/><path class="k1-zl-d6i"/></g>`,
		"fallback": "fmicon:html-5-twotone",
	});
}

export default Component;
