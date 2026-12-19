import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tfpsmkvne.css';
import '../../css/m/mdd9rz7mo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tfpsmkvne"/><circle class="mdd9rz7mo"/></g>`,
		"fallback": "siunta:weight",
	});
}

export default Component;
