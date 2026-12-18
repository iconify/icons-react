import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bsxhqhtwb.css';
import '../../css/p/pivno3w3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bsxhqhtwb"/><path class="pivno3w3c"/></g>`,
		"fallback": "nodo:yogurt",
	});
}

export default Component;
