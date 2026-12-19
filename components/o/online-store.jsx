import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kxk4c8klj.css';
import '../../css/h/h4o0iqvgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="kxk4c8klj"/><path class="h4o0iqvgb"/></g>`,
		"fallback": "siunta:online-store",
	});
}

export default Component;
