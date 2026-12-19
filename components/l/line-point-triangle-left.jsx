import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m5vd7cbhm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m5vd7cbhm"/>`,
		"fallback": "qingicon:line-point-triangle-left",
	});
}

export default Component;
