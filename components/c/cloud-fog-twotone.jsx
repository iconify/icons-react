import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/sba716bkm.css';
import '../../css/t/tbwh06bds.css';
import '../../css/v/vdvjumuwj.css';
import '../../css/d/d-_8bsy1e.css';
import '../../css/u/uh0i__bfg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="sba716bkm"/><path class="tbwh06bds"/><path class="vdvjumuwj"/><path class="d-_8bsy1e"/><path class="uh0i__bfg"/></g>`,
		"fallback": "fmicon:cloud-fog-twotone",
	});
}

export default Component;
