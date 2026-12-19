import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bkw-5obvv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bkw-5obvv"/>`,
		"fallback": "qingicon:square-element-vert-cl",
	});
}

export default Component;
