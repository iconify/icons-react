import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h9so5-n-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h9so5-n-e"/>`,
		"fallback": "qingicon:globe-stand-3",
	});
}

export default Component;
