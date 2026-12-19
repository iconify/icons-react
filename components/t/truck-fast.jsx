import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b6hqk-bcy.css';
import '../../css/k/kz43o5b3y.css';
import '../../css/k/kr2dpl6qb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b6hqk-bcy"/><circle class="kz43o5b3y"/><circle class="kr2dpl6qb"/></g>`,
		"fallback": "siunta:truck-fast",
	});
}

export default Component;
