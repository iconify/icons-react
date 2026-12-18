import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/natcxcbwg.css';
import '../../css/t/t-y3vem1k.css';
import '../../css/o/o9d05xbyt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="natcxcbwg"/><path class="t-y3vem1k"/><path class="o9d05xbyt"/></g>`,
		"fallback": "nodo:paintbrush-settings",
	});
}

export default Component;
