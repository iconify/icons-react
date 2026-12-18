import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xw5-uibyg.css';
import '../../css/z/zo_8l9b9k.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xw5-uibyg"/><path class="zo_8l9b9k"/><circle class="k5cuun4bu"/></g>`,
		"fallback": "nodo:rfid",
	});
}

export default Component;
