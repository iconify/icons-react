import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ipzejuxrp.css';
import '../../css/k/k7zt25_qs.css';
import '../../css/v/vgem8xb2j.css';
import '../../css/q/qd5uemblr.css';
import '../../css/l/l6os_-gwt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ipzejuxrp"/><path class="k7zt25_qs"/><path class="vgem8xb2j"/><path class="qd5uemblr"/><path class="l6os_-gwt"/></g>`,
		"fallback": "fmicon:git-merge-outline",
	});
}

export default Component;
