import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yqi9-tbut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yqi9-tbut"/>`,
		"fallback": "qingicon:layer-blur-half-effect",
	});
}

export default Component;
