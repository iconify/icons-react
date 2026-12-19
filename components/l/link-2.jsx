import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ilu1-h-0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ilu1-h-0t"/>`,
		"fallback": "qingicon:link-2",
	});
}

export default Component;
