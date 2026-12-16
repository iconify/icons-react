import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zoxng4cqb.css';
import '../../css/a/a2r8_9bpn.css';
import '../../css/j/jl18aac2u.css';
import '../../css/b/bgxt_3yyh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="zoxng4cqb"/><path class="a2r8_9bpn wm-k"/><path class="jl18aac2u wm-k"/><path class="bgxt_3yyh wm-a"/></g>`,
		"fallback": "withicons:ferris-wheel-sketch",
	});
}

export default Component;
