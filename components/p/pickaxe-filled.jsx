import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xv-oeel3z.css';
import '../../css/v/vgymsoc5a.css';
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
		"content": `<g class="dt0cm9dhy"><path class="xv-oeel3z"/><path class="vgymsoc5a"/><path class="dinr75_iv"/><path class="eb300ubfl"/><path class="z_dem983y"/><path class="qq6_ikbsl"/></g>`,
		"fallback": "kineticons:pickaxe-filled",
	});
}

export default Component;
