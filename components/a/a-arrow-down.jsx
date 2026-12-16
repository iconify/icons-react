import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/x/xig5m5byn.css';
import '../../css/x/xae2n9b5j.css';
import '../../css/e/evqcb0yqa.css';
import '../../css/x/xzl5qacvz.css';
import '../../css/z/zs74gd5ux.css';
import '../../css/l/lbizpqlff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="wm-shadow xig5m5byn"/><path class="xae2n9b5j"/><path class="evqcb0yqa"/><path class="xzl5qacvz"/><path class="wm-shine zs74gd5ux"/><path class="lbizpqlff wm-deco"/></g>`,
		"fallback": "withicons-sticker:a-arrow-down",
	});
}

export default Component;
