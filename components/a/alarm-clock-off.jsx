import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xun94vvon.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xun94vvon"/><line x1="7.25" x2="5.75" y1="18.75" y2="20.5"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:alarm-clock-off",
	});
}

export default Component;
