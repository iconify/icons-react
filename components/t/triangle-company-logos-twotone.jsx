import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qjomcnbwj.css';
import '../../css/r/r-w_mm9-o.css';
import '../../css/p/p6w71bcju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qjomcnbwj"/><path class="r-w_mm9-o"/><path class="p6w71bcju"/></g>`,
		"fallback": "fmicon:triangle-company-logos-twotone",
	});
}

export default Component;
