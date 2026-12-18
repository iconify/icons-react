import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zd0wcmbxx.css';
import '../../css/m/mp70m5fqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zd0wcmbxx"/><line x1="7.83" x2="16.17" y1="11.5" y2="11.5"/><rect class="mp70m5fqs"/></g>`,
		"fallback": "nodo:text-color",
	});
}

export default Component;
