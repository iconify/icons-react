import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ng0pzovye.css';
import '../../css/i/i_36pd0rb.css';
import '../../css/i/irbr_wb2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ng0pzovye"/><path class="i_36pd0rb"/><path class="irbr_wb2n"/></g>`,
		"fallback": "fmicon:element-1-broken",
	});
}

export default Component;
