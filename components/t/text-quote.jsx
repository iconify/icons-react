import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/e/esvq7_beb.css';
import '../../css/k/kwlz0kbpu.css';
import '../../css/q/qpwtj7bda.css';
import '../../css/v/vwhkfli-t.css';
import '../../css/l/lf8xd1sua.css';
import '../../css/c/cplyi0b8x.css';
import '../../css/c/cclge1lip.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="esvq7_beb wm-shadow"/><path class="kwlz0kbpu"/><path class="qpwtj7bda"/><path class="vwhkfli-t"/><path class="lf8xd1sua wm-shine"/><path class="cplyi0b8x wm-deco"/><path class="cclge1lip wm-deco"/></g>`,
		"fallback": "withicons-sticker:text-quote",
	});
}

export default Component;
