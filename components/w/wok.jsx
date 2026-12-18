import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i6v8olbur.css';
import '../../css/t/tclrd8mrq.css';
import '../../css/q/q_zt22b1u.css';
import '../../css/l/lrn1tqboh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i6v8olbur"/><line x1="16.5" x2="20.75" y1="12" y2="9.25"/><circle class="tclrd8mrq"/><circle class="q_zt22b1u"/><circle class="lrn1tqboh"/></g>`,
		"fallback": "nodo:wok",
	});
}

export default Component;
