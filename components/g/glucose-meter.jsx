import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l_esbn90f.css';
import '../../css/u/u8wlsl2lq.css';
import '../../css/s/s-zwv5b5a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="l_esbn90f"/><rect class="u8wlsl2lq"/><path class="s-zwv5b5a"/></g>`,
		"fallback": "nodo:glucose-meter",
	});
}

export default Component;
