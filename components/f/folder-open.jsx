import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/m/m74ra7j7q.css';
import '../../css/z/zskaw903y.css';
import '../../css/y/y32t28bbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="m74ra7j7q"/><path class="zskaw903y"/><path class="y32t28bbb"/></g>`,
		"fallback": "fmicon:folder-open",
	});
}

export default Component;
