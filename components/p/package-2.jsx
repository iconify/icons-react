import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vn-2h7_fm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vn-2h7_fm"/>`,
		"fallback": "qingicon:package-2",
	});
}

export default Component;
