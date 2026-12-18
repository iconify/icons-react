import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/adtnlezas.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="adtnlezas"/><line x1="6.5" x2="17.5" y1="17" y2="17"/><line x1="10" x2="10" y1="17" y2="14"/><line x1="14" x2="14" y1="17" y2="14"/></g>`,
		"fallback": "nodo:chef-hat",
	});
}

export default Component;
