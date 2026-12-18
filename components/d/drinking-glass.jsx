import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z810jii1o.css';
import '../../css/y/y5gd7417y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z810jii1o"/><line x1="6.5" x2="17.5" y1="11.5" y2="11.5"/><path class="y5gd7417y"/></g>`,
		"fallback": "nodo:drinking-glass",
	});
}

export default Component;
