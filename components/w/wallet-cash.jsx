import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/opgu-wguh.css';
import '../../css/n/nc1znbchm.css';
import '../../css/i/ifjjl5bpb.css';
import '../../css/h/hqqu2obtp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="opgu-wguh"/><path class="nc1znbchm"/><path class="ifjjl5bpb"/><path class="hqqu2obtp"/></g>`,
		"fallback": "biskit:wallet-cash",
	});
}

export default Component;
