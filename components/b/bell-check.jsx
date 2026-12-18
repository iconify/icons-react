import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y_p3tlbwn.css';
import '../../css/o/oqrcvpbly.css';
import '../../css/z/ziux8lrgt.css';
import '../../css/h/h5m8qgbjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="y_p3tlbwn"/><path class="oqrcvpbly"/><path class="ziux8lrgt"/><path class="h5m8qgbjw"/></g>`,
		"fallback": "kubai-line:bell-check",
	});
}

export default Component;
