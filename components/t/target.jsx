import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/qo64-bb9k.css';
import '../../css/l/lu-_ojblf.css';
import '../../css/h/h6tp_o83e.css';
import '../../css/i/i4gtupb2j.css';
import '../../css/u/ukupx2beq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="qo64-bb9k"/><path class="lu-_ojblf"/><path class="h6tp_o83e"/><path class="i4gtupb2j"/><path class="ukupx2beq"/></g>`,
		"fallback": "biskit:target",
	});
}

export default Component;
