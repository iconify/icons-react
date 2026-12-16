import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/c/coynxabas.css';
import '../../css/j/jooboubak.css';
import '../../css/f/fx40-wbtn.css';
import '../../css/w/wcoslrj5d.css';
import '../../css/m/mlxoisbzp.css';
import '../../css/s/sjgcrcdjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="coynxabas wm-shadow"/><path class="jooboubak"/><path class="fx40-wbtn"/><path class="wcoslrj5d"/><path class="mlxoisbzp wm-shine"/><path class="sjgcrcdjv wm-deco"/></g>`,
		"fallback": "withicons-sticker:badge-minus",
	});
}

export default Component;
