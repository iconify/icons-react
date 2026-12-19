import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/p71e6yb5p.css';
import '../../css/v/vc5a6m3yn.css';
import '../../css/u/u8s2g6bxj.css';
import '../../css/i/idfl8xrux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="p71e6yb5p"/><path class="vc5a6m3yn"/><path class="u8s2g6bxj"/><path class="idfl8xrux"/></g>`,
		"fallback": "fmicon:filter-edit-broken",
	});
}

export default Component;
