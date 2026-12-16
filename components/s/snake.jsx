import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/b/bvjb43l6y.css';
import '../../css/v/vglvy7hft.css';
import '../../css/o/oydwymqzf.css';
import '../../css/d/dx0tihbht.css';
import '../../css/q/qf-zjlbia.css';
import '../../css/a/anlewcbxw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="bvjb43l6y wm-shadow"/><path class="vglvy7hft"/><path class="oydwymqzf"/><path class="dx0tihbht"/><path class="qf-zjlbia wm-shine"/><path class="anlewcbxw wm-deco"/></g>`,
		"fallback": "withicons-sticker:snake",
	});
}

export default Component;
