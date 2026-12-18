import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sory8rbxi.css';
import '../../css/g/g4osnobkt.css';
import '../../css/i/ilzch2bnz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="sory8rbxi"/><rect class="g4osnobkt"/><path class="ilzch2bnz"/></g>`,
		"fallback": "nodo:person-lying",
	});
}

export default Component;
