import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lt0lccbnk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lt0lccbnk"/>`,
		"fallback": "qingicon:lightning",
	});
}

export default Component;
