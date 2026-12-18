import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/av8y-4b1b.css';
import '../../css/x/xn-0agmvk.css';
import '../../css/r/rx76fgbrd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="av8y-4b1b"/><line x1="12" x2="12" y1="16.5" y2="20.5"/><line x1="8" x2="16" y1="20.5" y2="20.5"/><circle class="xn-0agmvk"/><circle class="rx76fgbrd"/></g>`,
		"fallback": "nodo:screen-record",
	});
}

export default Component;
