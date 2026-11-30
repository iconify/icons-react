import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/paevp_n7j.css';
import '../../css/v/vslz5yb3q.css';
import '../../css/e/eob2zbc5p.css';
import '../../css/l/lb-aoir-c.css';
import '../../css/s/szf03gn7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="paevp_n7j"/><path class="vslz5yb3q"/><path class="eob2zbc5p"/><path class="lb-aoir-c"/><path class="szf03gn7x"/></g>`,
		"fallback": "kineticons:list-filter-plus",
	});
}

export default Component;
