import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/zsmtm9bgp.css';
import '../../css/y/y06lwpm3j.css';
import '../../css/r/rtfqiobej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="zsmtm9bgp"/><path class="y06lwpm3j"/><path class="rtfqiobej"/></g>`,
		"fallback": "fmicon:speaker-twotone",
	});
}

export default Component;
