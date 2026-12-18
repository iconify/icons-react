import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skt8xiv2c.css';
import '../../css/h/hzuwybb2v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="skt8xiv2c"/><path class="hzuwybb2v"/><line x1="8.5" x2="15.5" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:poster",
	});
}

export default Component;
