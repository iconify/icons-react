import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pq_0x8tvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pq_0x8tvx"/>`,
		"fallback": "qingicon:circle-rhombus-horiz",
	});
}

export default Component;
