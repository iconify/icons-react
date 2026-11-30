import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v9_1-udxi.css';
import '../../css/v/v96chjbzo.css';
import '../../css/j/jlso60a8m.css';
import '../../css/k/kkq3dhx5u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v9_1-udxi"/><path class="v96chjbzo"/><path class="jlso60a8m"/><path class="kkq3dhx5u"/><path class="v9_1-udxi"/><path class="v96chjbzo"/><path class="jlso60a8m"/><path class="kkq3dhx5u"/></g>`,
		"fallback": "kineticons:gamepad-directional-duotone",
	});
}

export default Component;
