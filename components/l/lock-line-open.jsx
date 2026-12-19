import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q44o_gbfc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q44o_gbfc"/>`,
		"fallback": "qingicon:lock-line-open",
	});
}

export default Component;
