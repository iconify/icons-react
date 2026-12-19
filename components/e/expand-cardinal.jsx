import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m39226dvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m39226dvf"/>`,
		"fallback": "qingicon:expand-cardinal",
	});
}

export default Component;
