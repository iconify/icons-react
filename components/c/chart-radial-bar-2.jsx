import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bhu35ubha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bhu35ubha"/>`,
		"fallback": "qingicon:chart-radial-bar-2",
	});
}

export default Component;
