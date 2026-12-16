import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/c/coynxabas.css';
import '../../css/j/jooboubak.css';
import '../../css/j/j7q9xobfv.css';
import '../../css/q/qsog1fc1f.css';
import '../../css/m/mlxoisbzp.css';
import '../../css/q/qxa552b8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="coynxabas wm-shadow"/><path class="jooboubak"/><path class="j7q9xobfv"/><path class="qsog1fc1f"/><path class="mlxoisbzp wm-shine"/><path class="qxa552b8g wm-deco"/></g>`,
		"fallback": "withicons-sticker:badge-plus",
	});
}

export default Component;
