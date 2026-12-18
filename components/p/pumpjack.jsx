import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wh4ylm5sw.css';
import '../../css/y/yuyo1vj1l.css';
import '../../css/k/kwaigm8ti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wh4ylm5sw"/><line x1="7" x2="18" y1="9" y2="9"/><path class="yuyo1vj1l"/><line x1="5.5" x2="5.5" y1="12" y2="20.5"/><line x1="18" x2="18" y1="9" y2="13.75"/><circle class="kwaigm8ti"/><line x1="2.75" x2="21.25" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:pumpjack",
	});
}

export default Component;
