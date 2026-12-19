import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xp1tmlx7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xp1tmlx7z"/>`,
		"fallback": "qingicon:flower-3",
	});
}

export default Component;
