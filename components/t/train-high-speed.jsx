import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hto30ybvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hto30ybvb"/>`,
		"fallback": "vadivam:train-high-speed",
	});
}

export default Component;
