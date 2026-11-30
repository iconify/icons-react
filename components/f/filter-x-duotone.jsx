import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oatdzibfu.css';
import '../../css/u/u51ltkb7j.css';
import '../../css/u/u88j7fb3c.css';
import '../../css/i/iqfqm_7io.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oatdzibfu"/><path class="u51ltkb7j"/><path class="u88j7fb3c"/><path class="iqfqm_7io"/></g>`,
		"fallback": "kineticons:filter-x-duotone",
	});
}

export default Component;
