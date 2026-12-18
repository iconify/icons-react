import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v8sg_tuwg.css';
import '../../css/d/dan62-49z.css';
import '../../css/y/yghwbpbka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v8sg_tuwg"/><path class="dan62-49z"/><line x1="7.25" x2="5.75" y1="18.75" y2="20.5"/><path class="yghwbpbka"/></g>`,
		"fallback": "nodo:alarm-clock-settings",
	});
}

export default Component;
