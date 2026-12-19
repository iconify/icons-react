import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h105b9bei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h105b9bei"/>`,
		"fallback": "qingicon:hexagon-striped-lines",
	});
}

export default Component;
