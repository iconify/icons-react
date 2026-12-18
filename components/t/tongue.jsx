import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bs2a88bou.css';
import '../../css/a/ac4sbsb9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bs2a88bou"/><path class="ac4sbsb9f"/><line x1="12" x2="12" y1="13.25" y2="15.75"/></g>`,
		"fallback": "nodo:tongue",
	});
}

export default Component;
