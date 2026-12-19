import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aawzj5ahm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aawzj5ahm"/>`,
		"fallback": "qingicon:circle-nested-bottom-right",
	});
}

export default Component;
