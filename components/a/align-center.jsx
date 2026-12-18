import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k26e5j8dd.css';
import '../../css/q/q126d4brj.css';
import '../../css/q/q5nparb4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k26e5j8dd"/><path class="q126d4brj"/><path class="q5nparb4o"/></g>`,
		"fallback": "biskit:align-center",
	});
}

export default Component;
