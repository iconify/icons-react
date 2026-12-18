import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y7qjbn1qp.css';
import '../../css/h/hupbnkb5t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y7qjbn1qp"/><path class="hupbnkb5t"/></g>`,
		"fallback": "biskit:user-id",
	});
}

export default Component;
