import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ot09ccfxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ot09ccfxx"/>`,
		"fallback": "qingicon:circle-square-overlap-2",
	});
}

export default Component;
