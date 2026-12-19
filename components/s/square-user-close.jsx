import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eur1a4jvt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eur1a4jvt"/>`,
		"fallback": "qingicon:square-user-close",
	});
}

export default Component;
