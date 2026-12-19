import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tzm0ebcag.css';
import '../../css/i/icu8s--qx.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tzm0ebcag"/><path class="icu8s--qx"/><path class="npexi2b6w"/></g>`,
		"fallback": "fmicon:arrow-down-2-broken",
	});
}

export default Component;
