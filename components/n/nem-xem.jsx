import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/f/fk9ji2bdv.css';
import '../../css/c/crk5c2bhc.css';
import '../../css/a/a81jjxb-r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="fk9ji2bdv"/><path class="crk5c2bhc"/><path class="a81jjxb-r"/></g>`,
		"fallback": "fmicon:nem-xem",
	});
}

export default Component;
