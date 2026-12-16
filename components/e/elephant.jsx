import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/a/a2ka09b7d.css';
import '../../css/t/t92e0gb6a.css';
import '../../css/j/j2zhh_trq.css';
import '../../css/d/ddjhlzb5y.css';
import '../../css/k/karesobny.css';
import '../../css/t/tv5yr4beu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="a2ka09b7d wm-shadow"/><path class="t92e0gb6a"/><path class="j2zhh_trq"/><path class="ddjhlzb5y"/><path class="karesobny wm-shine"/><path class="tv5yr4beu wm-deco"/></g>`,
		"fallback": "withicons-sticker:elephant",
	});
}

export default Component;
