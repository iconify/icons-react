import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l-cqh0dzg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l-cqh0dzg"/>`,
		"fallback": "qingicon:thermometer-hot",
	});
}

export default Component;
