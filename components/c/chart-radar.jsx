import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/au8yx0b4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="au8yx0b4l"/>`,
		"fallback": "qingicon:chart-radar",
	});
}

export default Component;
