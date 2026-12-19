import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g55h6-bmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g55h6-bmi"/>`,
		"fallback": "qingicon:album-arrow-right",
	});
}

export default Component;
