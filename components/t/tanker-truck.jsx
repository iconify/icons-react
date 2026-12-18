import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fxnnd5bsd.css';
import '../../css/q/q98zhh-3u.css';
import '../../css/v/v33nztblr.css';
import '../../css/t/t5_e7c1xj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fxnnd5bsd"/><line x1="8.5" x2="15.5" y1="16.5" y2="16.5"/><circle class="q98zhh-3u"/><circle class="v33nztblr"/><path class="t5_e7c1xj"/></g>`,
		"fallback": "nodo:tanker-truck",
	});
}

export default Component;
