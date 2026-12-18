import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uykwuubdx.css';
import '../../css/s/s0t03ip5j.css';
import '../../css/y/y72eoyb7o.css';
import '../../css/v/vczonf68b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uykwuubdx"/><rect class="s0t03ip5j"/><rect class="y72eoyb7o"/><path class="vczonf68b"/></g>`,
		"fallback": "nodo:noise-cancelling",
	});
}

export default Component;
