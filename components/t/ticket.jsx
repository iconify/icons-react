import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/x/x-j7gibvc.css';
import '../../css/a/a-bnsdb_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="x-j7gibvc"/><path class="a-bnsdb_x"/></g>`,
		"fallback": "biskit:ticket",
	});
}

export default Component;
