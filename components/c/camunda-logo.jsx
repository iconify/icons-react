import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xej3s5b-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xej3s5b-e"/>`,
		"fallback": "kineticons:camunda-logo",
	});
}

export default Component;
