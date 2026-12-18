import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lxzz25ofp.css';
import '../../css/w/wym6vubyl.css';
import '../../css/q/q85zcbchq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lxzz25ofp"/><circle class="wym6vubyl"/><path class="q85zcbchq"/></g>`,
		"fallback": "nodo:child-seat",
	});
}

export default Component;
