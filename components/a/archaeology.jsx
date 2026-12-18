import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tz391wbwz.css';
import '../../css/k/kg3bcgbkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tz391wbwz"/><line x1="2.75" x2="21.25" y1="20.75" y2="20.75"/><line x1="17.75" x2="20.75" y1="9" y2="3.5"/><path class="kg3bcgbkw"/></g>`,
		"fallback": "nodo:archaeology",
	});
}

export default Component;
