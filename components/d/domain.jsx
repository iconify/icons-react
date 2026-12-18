import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r988iwzkx.css';
import '../../css/h/h0od88bnf.css';
import '../../css/t/tn4wxgbbb.css';
import '../../css/d/dkpepqimr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r988iwzkx"/><line x1="4.5" x2="19.5" y1="10.5" y2="10.5"/><path class="h0od88bnf"/><rect class="tn4wxgbbb"/><circle class="dkpepqimr"/><line x1="10" x2="17.5" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:domain",
	});
}

export default Component;
