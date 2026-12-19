import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/j/jy340_b8w.css';
import '../../css/t/trxxz0bto.css';
import '../../css/p/pdb40fbeb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="jy340_b8w"/><path class="trxxz0bto"/><path class="pdb40fbeb"/></g>`,
		"fallback": "fmicon:notification-twotone",
	});
}

export default Component;
