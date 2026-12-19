import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/b/b4y6zmbwq.css';
import '../../css/h/h_lfbsfnr.css';
import '../../css/r/rhlcmibha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="b4y6zmbwq"/><path class="h_lfbsfnr"/><path class="rhlcmibha"/></g>`,
		"fallback": "fmicon:folder-cloud-broken",
	});
}

export default Component;
