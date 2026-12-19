import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/eg_7jac0a.css';
import '../../css/n/n5upt8_ez.css';
import '../../css/h/hp_t1sb6m.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="eg_7jac0a"/><path class="n5upt8_ez"/><path class="hp_t1sb6m"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:nebulas-nas",
	});
}

export default Component;
