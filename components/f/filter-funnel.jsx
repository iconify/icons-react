import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jfmv2da6x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jfmv2da6x"/>`,
		"fallback": "qingicon:filter-funnel",
	});
}

export default Component;
