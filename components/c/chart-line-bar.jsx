import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nn5ze39ba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nn5ze39ba"/>`,
		"fallback": "qingicon:chart-line-bar",
	});
}

export default Component;
