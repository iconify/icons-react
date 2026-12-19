import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bgy196b3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bgy196b3s"/>`,
		"fallback": "qingicon:circle-dashed-arrow-down-left",
	});
}

export default Component;
