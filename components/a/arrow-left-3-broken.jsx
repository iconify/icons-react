import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dfb_cyqmm.css';
import '../../css/g/g--5l1bnh.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dfb_cyqmm"/><path class="g--5l1bnh"/><path class="npexi2b6w"/></g>`,
		"fallback": "fmicon:arrow-left-3-broken",
	});
}

export default Component;
