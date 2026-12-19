import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/g6vr5tzqg.css';
import '../../css/o/obavkqb6d.css';
import '../../css/j/jdi-2-bph.css';
import '../../css/o/oh2wwb7sh.css';
import '../../css/u/uvemt0b5p.css';
import '../../css/v/v67lhm8yc.css';
import '../../css/d/dk7ma5pkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="g6vr5tzqg"/><g class="obavkqb6d"><path class="jdi-2-bph"/><path class="oh2wwb7sh"/><path class="uvemt0b5p"/><path class="v67lhm8yc"/></g><path class="dk7ma5pkz"/></g>`,
		"fallback": "fmicon:bag-twotone",
	});
}

export default Component;
