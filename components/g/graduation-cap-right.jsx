import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q345v7bhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q345v7bhv"/>`,
		"fallback": "qingicon:graduation-cap-right",
	});
}

export default Component;
