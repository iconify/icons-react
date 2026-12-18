import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7og65pwq.css';
import '../../css/g/g8yzohslb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c7og65pwq"/><line x1="9.52" x2="10.36" y1="11" y2="14.14"/><line x1="12.64" x2="13.74" y1="9.13" y2="13.24"/><line x1="16.54" x2="17.12" y1="10.16" y2="12.33"/><path class="g8yzohslb"/></g>`,
		"fallback": "nodo:hand-wave",
	});
}

export default Component;
