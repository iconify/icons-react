import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f30lcdbvh.css';
import '../../css/g/glltizeaz.css';
import '../../css/p/pl_xz0b-k.css';
import '../../css/l/l7o8wvbhu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f30lcdbvh"/><path class="glltizeaz"/><path class="pl_xz0b-k"/><path class="l7o8wvbhu"/></g>`,
		"fallback": "nodo:migration",
	});
}

export default Component;
