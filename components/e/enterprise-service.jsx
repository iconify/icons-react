import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mz-mxt0ip.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mz-mxt0ip"/>`,
		"fallback": "qingicon:enterprise-service",
	});
}

export default Component;
