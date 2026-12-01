import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/ke8re06tv.css';
import '../../css/a/aaxg9rbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ke8re06tv"/><path class="aaxg9rbvx"/></g>`,
		"fallback": "tabler:file-chart-filled",
	});
}

export default Component;
