import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y_k7e1q6i.css';
import '../../css/t/t09j7t_4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y_k7e1q6i"/><path class="t09j7t_4z"/></g>`,
		"fallback": "siunta:bag-euro",
	});
}

export default Component;
