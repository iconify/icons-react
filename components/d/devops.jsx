import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/akgslx5ah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="akgslx5ah"/>`,
		"fallback": "qingicon:devops",
	});
}

export default Component;
