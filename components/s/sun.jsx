import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aqhok2bbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="aqhok2bbj"/><line x1="12" x2="12" y1="3" y2="5"/><line x1="12" x2="12" y1="19" y2="21"/><line x1="3" x2="5" y1="12" y2="12"/><line x1="19" x2="21" y1="12" y2="12"/><line x1="5.64" x2="7.05" y1="5.64" y2="7.05"/><line x1="16.95" x2="18.36" y1="16.95" y2="18.36"/><line x1="5.64" x2="7.05" y1="18.36" y2="16.95"/><line x1="16.95" x2="18.36" y1="7.05" y2="5.64"/></g>`,
		"fallback": "nodo:sun",
	});
}

export default Component;
