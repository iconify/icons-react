import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/f-gkwqbhf.css';
import '../../css/q/q8lol-bxa.css';
import '../../css/t/tuozfqb-m.css';
import '../../css/d/dzab4snmr.css';
import '../../css/e/ey8lhklok.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="f-gkwqbhf"/><path class="q8lol-bxa"/><path class="tuozfqb-m"/><path class="dzab4snmr"/><path class="ey8lhklok"/></g>`,
		"fallback": "biskit:house",
	});
}

export default Component;
