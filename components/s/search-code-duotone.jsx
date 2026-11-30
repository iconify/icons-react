import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ik_uxnbab.css';
import '../../css/l/l2bcowbjy.css';
import '../../css/d/d-86gqbxp.css';
import '../../css/u/ulz4qzfmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ik_uxnbab"/><path class="l2bcowbjy"/><path class="d-86gqbxp"/><path class="ulz4qzfmi"/><path class="ik_uxnbab"/></g>`,
		"fallback": "kineticons:search-code-duotone",
	});
}

export default Component;
