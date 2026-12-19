import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nys5aorne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nys5aorne"/>`,
		"fallback": "qingicon:line-cap-round",
	});
}

export default Component;
