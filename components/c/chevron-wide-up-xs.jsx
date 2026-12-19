import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qdy8olb3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qdy8olb3p"/>`,
		"fallback": "qingicon:chevron-wide-up-xs",
	});
}

export default Component;
