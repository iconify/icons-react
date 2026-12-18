import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fy2tbhbyu.css';
import '../../css/q/qiw9l4beq.css';
import '../../css/w/w84i3zbuw.css';
import '../../css/s/s_tt2vyhi.css';
import '../../css/k/kqnkdgbcy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fy2tbhbyu"/><path class="qiw9l4beq"/><circle class="w84i3zbuw"/><circle class="s_tt2vyhi"/><circle class="kqnkdgbcy"/></g>`,
		"fallback": "nodo:salt-shaker",
	});
}

export default Component;
