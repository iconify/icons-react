import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v88wbgb7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v88wbgb7d"/>`,
		"fallback": "qingicon:mail-dot-corner",
	});
}

export default Component;
