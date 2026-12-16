import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/m/mze0tybgz.css';
import '../../css/w/w4-jvuafn.css';
import '../../css/y/ylhc2k9_j.css';
import '../../css/k/kkujixbrt.css';
import '../../css/m/mkonn8msi.css';
import '../../css/t/tv5yr4beu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="mze0tybgz wm-shadow"/><path class="w4-jvuafn"/><path class="ylhc2k9_j"/><path class="kkujixbrt"/><path class="mkonn8msi wm-shine"/><path class="tv5yr4beu wm-deco"/></g>`,
		"fallback": "withicons-sticker:chart-radar",
	});
}

export default Component;
