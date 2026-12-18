import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jyjp61bnx.css';
import '../../css/q/qsmi-ph5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jyjp61bnx"/><path class="qsmi-ph5r"/><line x1="7.75" x2="16.25" y1="17.75" y2="17.75"/><line x1="3.4" x2="5.65" y1="14.5" y2="15.5"/><line x1="20.6" x2="18.35" y1="14.5" y2="15.5"/></g>`,
		"fallback": "nodo:sweater",
	});
}

export default Component;
