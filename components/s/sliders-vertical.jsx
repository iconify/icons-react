import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-vuf1b5u.css';
import '../../css/k/ksry81pzn.css';
import '../../css/h/hmvdgg4xv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="w-vuf1b5u"/><rect class="ksry81pzn"/><rect class="hmvdgg4xv"/><line x1="6" x2="6" y1="3.5" y2="13"/><line x1="6" x2="6" y1="16.5" y2="20.5"/><line x1="12" x2="12" y1="3.5" y2="6.5"/><line x1="12" x2="12" y1="10" y2="20.5"/><line x1="18" x2="18" y1="3.5" y2="12"/><line x1="18" x2="18" y1="15.5" y2="20.5"/></g>`,
		"fallback": "nodo:sliders-vertical",
	});
}

export default Component;
