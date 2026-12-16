import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m19cgrbkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m19cgrbkm"/>`,
		"fallback": "thesvg:pydantic-legacy",
	});
}

export default Component;
