import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y_k7e1q6i.css';
import '../../css/o/olppogb6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y_k7e1q6i"/><path class="olppogb6q"/></g>`,
		"fallback": "siunta:bag-percent",
	});
}

export default Component;
