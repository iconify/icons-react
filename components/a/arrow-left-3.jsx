import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/d/dfb_cyqmm.css';
import '../../css/g/g--5l1bnh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ey-iqibqg"/><path class="dfb_cyqmm"/><path class="g--5l1bnh"/></g>`,
		"fallback": "fmicon:arrow-left-3",
	});
}

export default Component;
