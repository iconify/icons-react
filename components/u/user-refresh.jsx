import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r42a8c_sb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r42a8c_sb"/>`,
		"fallback": "qingicon:user-refresh",
	});
}

export default Component;
