import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gaz0-huwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gaz0-huwd"/>`,
		"fallback": "qingicon:table-border-left",
	});
}

export default Component;
