import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n_9co2b6m.css';
import '../../css/d/dinr75_iv.css';
import '../../css/e/eb300ubfl.css';
import '../../css/z/z_dem983y.css';
import '../../css/q/qq6_ikbsl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n_9co2b6m"/><path class="dinr75_iv"/><path class="eb300ubfl"/><path class="z_dem983y"/><path class="qq6_ikbsl"/><path class="dinr75_iv"/></g>`,
		"fallback": "kineticons:pickaxe-duotone",
	});
}

export default Component;
