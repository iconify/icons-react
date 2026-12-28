import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qe97cg-lx.css';
import '../../css/g/gov_lkbkn.css';
import '../../css/u/ur7yw0b7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qe97cg-lx"/><path class="gov_lkbkn"/><path class="ur7yw0b7c"/></g>`,
		"fallback": "tabler:chart-trend-down",
	});
}

export default Component;
