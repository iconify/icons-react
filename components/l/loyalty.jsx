import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rfii-0k4v.css';
import '../../css/z/zdp-wib8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="rfii-0k4v"/><path class="zdp-wib8l"/></g>`,
		"fallback": "siunta:loyalty",
	});
}

export default Component;
