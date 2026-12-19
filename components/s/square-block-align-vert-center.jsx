import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eula_ubzl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eula_ubzl"/>`,
		"fallback": "qingicon:square-block-align-vert-center",
	});
}

export default Component;
