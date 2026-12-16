import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yrk6osb5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yrk6osb5v"/>`,
		"fallback": "meteor-icons:align-justify",
	});
}

export default Component;
