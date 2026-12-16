import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/w/wzuye7bdg.css';
import '../../css/i/i1v6ehc1q.css';
import '../../css/k/kb6ezqarq.css';
import '../../css/t/taizvfblr.css';
import '../../css/c/coeyjibme.css';
import '../../css/r/rjas32bmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="wm-shadow wzuye7bdg"/><path class="i1v6ehc1q"/><path class="kb6ezqarq"/><path class="taizvfblr"/><path class="coeyjibme wm-shine"/><path class="rjas32bmi wm-deco"/></g>`,
		"fallback": "withicons-sticker:shield-ellipsis",
	});
}

export default Component;
