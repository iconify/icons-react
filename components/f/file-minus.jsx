import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qu85iy1aj.css';
import '../../css/r/rmxsvoi8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qu85iy1aj"/><path class="rmxsvoi8a"/></g>`,
		"fallback": "matita:file-minus",
	});
}

export default Component;
