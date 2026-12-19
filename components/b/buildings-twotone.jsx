import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/ytnidel9f.css';
import '../../css/t/tnyq3sbzi.css';
import '../../css/w/wxn7aktni.css';
import '../../css/c/cbc_kybcp.css';
import '../../css/u/uanwmlbzq.css';
import '../../css/h/h80wuhb3f.css';
import '../../css/i/iwtk2nijo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ytnidel9f"/><path class="tnyq3sbzi"/><path class="wxn7aktni"/><path class="cbc_kybcp"/><path class="uanwmlbzq"/><path class="h80wuhb3f"/><path class="iwtk2nijo"/></g>`,
		"fallback": "fmicon:buildings-twotone",
	});
}

export default Component;
