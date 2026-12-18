import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/etrb6ogfr.css';
import '../../css/e/ekpdw-ouy.css';
import '../../css/e/esl2_qylm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="etrb6ogfr"/><line x1="12" x2="16.21" y1="14.5" y2="10.96"/><circle class="ekpdw-ouy"/><path class="esl2_qylm"/></g>`,
		"fallback": "nodo:satisfaction",
	});
}

export default Component;
