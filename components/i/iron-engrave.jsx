import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/q482adctg.css';
import '../../css/f/f6l381bmy.css';
import '../../css/l/l_w06ubrj.css';
import '../../css/l/l39e-8w2m.css';
import '../../css/c/c0u8uqbpz.css';
import '../../css/p/pz9t5d0pq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="q482adctg wm-k"/><path class="f6l381bmy wm-a"/><path class="l_w06ubrj wm-shadow"/><path class="l39e-8w2m wm-k"/><path class="c0u8uqbpz wm-k"/><path class="pz9t5d0pq wm-a"/></g>`,
		"fallback": "withicons:iron-engrave",
	});
}

export default Component;
