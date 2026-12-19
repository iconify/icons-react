import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yka4m0bpf.css';
import '../../css/e/e85xk6brb.css';
import '../../css/k/kz1r_bb-l.css';
import '../../css/c/cjtrwvb0j.css';
import '../../css/d/dgc7y3mck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yka4m0bpf"/><path class="e85xk6brb"/><path class="kz1r_bb-l"/><path class="cjtrwvb0j"/><path class="dgc7y3mck"/></g>`,
		"fallback": "fmicon:money-tick",
	});
}

export default Component;
