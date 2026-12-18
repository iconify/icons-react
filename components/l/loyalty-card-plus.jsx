import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kydrvza-i.css';
import '../../css/c/c4168mb1g.css';
import '../../css/s/s9d8c4bsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kydrvza-i"/><path class="c4168mb1g"/><line x1="14.5" x2="18.5" y1="10.25" y2="10.25"/><path class="s9d8c4bsj"/></g>`,
		"fallback": "nodo:loyalty-card-plus",
	});
}

export default Component;
