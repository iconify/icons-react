import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vxjyb5b-m.css';
import '../../css/s/s0bojacwy.css';
import '../../css/t/tzqeg188k.css';
import '../../css/n/nh_rrfbyj.css';
import '../../css/p/p_jcf4_oo.css';
import '../../css/g/ggmuwm74e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vxjyb5b-m"/><path class="s0bojacwy"/><path class="tzqeg188k"/><path class="nh_rrfbyj"/><path class="p_jcf4_oo"/><path class="ggmuwm74e"/></g>`,
		"fallback": "biskit:mailbox",
	});
}

export default Component;
