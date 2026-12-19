import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q-u6ci-sn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q-u6ci-sn"/>`,
		"fallback": "qingicon:inner-shadow-up-right",
	});
}

export default Component;
