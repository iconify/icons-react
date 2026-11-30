import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/up5f5lbsl.css';
import '../../css/g/g1t73gbkg.css';
import '../../css/p/ps-i5-meg.css';
import '../../css/k/khl9s36hy.css';
import '../../css/k/k6nj2fbya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="up5f5lbsl"/><path class="g1t73gbkg"/><path class="ps-i5-meg"/><path class="khl9s36hy"/><path class="k6nj2fbya"/><path class="up5f5lbsl"/></g>`,
		"fallback": "kineticons:list-clock-duotone",
	});
}

export default Component;
