import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hypz67boa.css';
import '../../css/y/y4u-o7bze.css';
import '../../css/d/d49t-hbnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hypz67boa"/><circle class="y4u-o7bze"/><circle class="d49t-hbnv"/></g>`,
		"fallback": "nodo:bull-market",
	});
}

export default Component;
