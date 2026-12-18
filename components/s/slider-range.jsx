import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bij3zcbco.css';
import '../../css/x/xfgecdbpk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="5" y1="12" y2="12"/><circle class="bij3zcbco"/><line x1="10" x2="14" y1="12" y2="12"/><circle class="xfgecdbpk"/><line x1="19" x2="21" y1="12" y2="12"/></g>`,
		"fallback": "nodo:slider-range",
	});
}

export default Component;
