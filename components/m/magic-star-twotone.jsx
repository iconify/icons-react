import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tens5kz8t.css';
import '../../css/q/qu1cp-bcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tens5kz8t"/><path class="qu1cp-bcj"/></g>`,
		"fallback": "fmicon:magic-star-twotone",
	});
}

export default Component;
