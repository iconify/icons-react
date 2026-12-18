import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h18ufpzwr.css';
import '../../css/e/eyuxqej-m.css';
import '../../css/u/ucbhwcc9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="h18ufpzwr"/><path class="eyuxqej-m"/><path class="ucbhwcc9p"/></g>`,
		"fallback": "nodo:water-bottle",
	});
}

export default Component;
