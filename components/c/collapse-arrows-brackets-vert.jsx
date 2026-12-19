import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zpb04eb6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zpb04eb6a"/>`,
		"fallback": "qingicon:collapse-arrows-brackets-vert",
	});
}

export default Component;
