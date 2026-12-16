import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/f/fqn7nccks.css';
import '../../css/b/b6o_x9b8u.css';
import '../../css/p/p_cfm-4jr.css';
import '../../css/g/g3zm9u0dv.css';
import '../../css/g/g4j8wob6p.css';
import '../../css/t/tjruv_bvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="fqn7nccks wm-shadow"/><path class="b6o_x9b8u"/><path class="p_cfm-4jr"/><path class="g3zm9u0dv"/><path class="g4j8wob6p wm-shine"/><path class="tjruv_bvz wm-deco"/></g>`,
		"fallback": "withicons-sticker:walkie-talkie",
	});
}

export default Component;
