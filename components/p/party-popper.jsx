import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x3rndhn6h.css';
import '../../css/u/uu5ni6bsi.css';
import '../../css/t/tru59ob9u.css';
import '../../css/p/pfwztuqce.css';
import '../../css/y/ym1xqwsbn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x3rndhn6h"/><path class="uu5ni6bsi"/><line x1="16.5" x2="19.5" y1="10" y2="8.5"/><circle class="tru59ob9u"/><circle class="pfwztuqce"/><circle class="ym1xqwsbn"/></g>`,
		"fallback": "nodo:party-popper",
	});
}

export default Component;
