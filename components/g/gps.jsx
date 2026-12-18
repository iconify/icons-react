import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j6aycsbta.css';
import '../../css/d/d7i6or1nf.css';
import '../../css/d/dfu7tjbzj.css';
import '../../css/i/iex945b7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j6aycsbta"/><circle class="d7i6or1nf"/><circle class="dfu7tjbzj"/><path class="iex945b7s"/></g>`,
		"fallback": "nodo:gps",
	});
}

export default Component;
