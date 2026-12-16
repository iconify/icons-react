import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/z/zgp0w9fbl.css';
import '../../css/v/v7lqnqbbv.css';
import '../../css/l/lznu9cblh.css';
import '../../css/d/d54i9pb2k.css';
import '../../css/u/u_dikabfz.css';
import '../../css/u/u7yd4kbiu.css';
import '../../css/o/odb4jcbcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="wm-shadow zgp0w9fbl"/><path class="v7lqnqbbv"/><path class="lznu9cblh"/><path class="d54i9pb2k"/><path class="u_dikabfz"/><path class="u7yd4kbiu wm-shine"/><path class="odb4jcbcd wm-deco"/></g>`,
		"fallback": "withicons-sticker:messages-square",
	});
}

export default Component;
