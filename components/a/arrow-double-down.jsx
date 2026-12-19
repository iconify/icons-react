import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wv269p3pa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wv269p3pa"/>`,
		"fallback": "qingicon:arrow-double-down",
	});
}

export default Component;
