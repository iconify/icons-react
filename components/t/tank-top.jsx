import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ckpddit9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ckpddit9z"/><line x1="5.75" x2="18.25" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:tank-top",
	});
}

export default Component;
