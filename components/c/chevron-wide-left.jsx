import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv87nmb-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sv87nmb-s"/>`,
		"fallback": "qingicon:chevron-wide-left",
	});
}

export default Component;
