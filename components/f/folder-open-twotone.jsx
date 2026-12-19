import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/m/m74ra7j7q.css';
import '../../css/y/y4h1n14qi.css';
import '../../css/g/g8d1idd1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="m74ra7j7q"/><path class="y4h1n14qi"/><path class="g8d1idd1x"/></g>`,
		"fallback": "fmicon:folder-open-twotone",
	});
}

export default Component;
