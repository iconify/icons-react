import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yrpd6pbeq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yrpd6pbeq"/>`,
		"fallback": "tabler:roller-skating-filled",
	});
}

export default Component;
