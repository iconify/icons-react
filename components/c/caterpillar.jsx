import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/byvipwevw.css';
import '../../css/o/ozzo00bni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="byvipwevw"/><circle class="ozzo00bni"/><line x1="15.39" x2="13.25" y1="7.7" y2="5"/><line x1="18.36" x2="20.75" y1="8.09" y2="6"/><line x1="5.95" x2="6.1" y1="19.49" y2="21"/><line x1="9.9" x2="10.3" y1="18.66" y2="20.25"/><line x1="14.16" x2="14.8" y1="16.99" y2="18.4"/></g>`,
		"fallback": "nodo:caterpillar",
	});
}

export default Component;
