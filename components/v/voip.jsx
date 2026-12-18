import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgi6rxzak.css';
import '../../css/f/fr4yr5byf.css';
import '../../css/j/j8v9l-_mn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hgi6rxzak"/><circle class="fr4yr5byf"/><line x1="12.5" x2="21" y1="7.25" y2="7.25"/><path class="j8v9l-_mn"/></g>`,
		"fallback": "nodo:voip",
	});
}

export default Component;
