import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_x5msbaq.css';
import '../../css/i/iydct-j9c.css';
import '../../css/l/llucs9p5u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="g_x5msbaq"/><path class="iydct-j9c"/><circle class="llucs9p5u"/><line x1="15.5" x2="18" y1="15" y2="12.5"/></g>`,
		"fallback": "nodo:blood-pressure",
	});
}

export default Component;
