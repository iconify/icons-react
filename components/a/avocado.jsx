import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/n/n39yg9b2z.css';
import '../../css/g/gxevjhxzx.css';
import '../../css/b/balkl6ppr.css';
import '../../css/j/jm1mqxbgm.css';
import '../../css/e/elgg20bge.css';
import '../../css/a/anc8o49yc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="n39yg9b2z wm-shadow"/><path class="gxevjhxzx"/><path class="balkl6ppr"/><path class="jm1mqxbgm"/><path class="elgg20bge wm-shine"/><path class="anc8o49yc wm-deco"/></g>`,
		"fallback": "withicons-sticker:avocado",
	});
}

export default Component;
