import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/o/ox9h5rb2q.css';
import '../../css/d/dfrhg7b3q.css';
import '../../css/t/tq4515rqt.css';
import '../../css/g/g_wbvpb2a.css';
import '../../css/k/k6e5x3b5i.css';
import '../../css/h/hx71cnbdn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="ox9h5rb2q wm-shadow"/><path class="dfrhg7b3q"/><path class="tq4515rqt"/><path class="g_wbvpb2a"/><path class="k6e5x3b5i wm-shine"/><path class="hx71cnbdn wm-deco"/></g>`,
		"fallback": "withicons-sticker:arrow-big-right",
	});
}

export default Component;
