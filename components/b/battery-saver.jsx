import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gb2mbhbgn.css';
import '../../css/u/uqoac3b9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gb2mbhbgn"/><path class="uqoac3b9m"/><line x1="7.5" x2="11" y1="15" y2="11.5"/></g>`,
		"fallback": "nodo:battery-saver",
	});
}

export default Component;
