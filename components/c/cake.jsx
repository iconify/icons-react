import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k451ysbsp.css';
import '../../css/v/vkpvhrbcb.css';
import '../../css/m/m8yxxybbl.css';
import '../../css/r/r_um2abal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="k451ysbsp"/><path class="vkpvhrbcb"/><path class="m8yxxybbl"/><path class="r_um2abal"/></g>`,
		"fallback": "matita:cake",
	});
}

export default Component;
