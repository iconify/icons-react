import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/prx551bsr.css';
import '../../css/p/pa0qzh1rt.css';
import '../../css/x/xj34s6hry.css';
import '../../css/u/u_qo_pl_o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="prx551bsr"/><path class="pa0qzh1rt"/><path class="xj34s6hry"/><path class="u_qo_pl_o"/></g>`,
		"fallback": "biskit:user-add-2",
	});
}

export default Component;
