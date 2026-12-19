import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dyiwio-1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dyiwio-1k"/>`,
		"fallback": "qingicon:square-chart-kanban",
	});
}

export default Component;
