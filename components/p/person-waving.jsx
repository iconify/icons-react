import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kmymdibie.css';
import '../../css/o/o6fygst3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="kmymdibie"/><path class="o6fygst3j"/></g>`,
		"fallback": "nodo:person-waving",
	});
}

export default Component;
