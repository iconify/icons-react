import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/x/xc0ulbcob.css';
import '../../css/j/j1_ua3v6d.css';
import '../../css/c/csrlkqi8s.css';
import '../../css/j/j6q_fqbpi.css';
import '../../css/l/lfk4d5twm.css';
import '../../css/a/aexe23bqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="wm-shadow xc0ulbcob"/><path class="j1_ua3v6d"/><path class="csrlkqi8s"/><path class="j6q_fqbpi"/><path class="lfk4d5twm wm-shine"/><path class="aexe23bqk wm-deco"/></g>`,
		"fallback": "withicons-sticker:arrow-right-left",
	});
}

export default Component;
