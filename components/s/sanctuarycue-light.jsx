import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hr2h96b4x.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hr2h96b4x"/>`,
		"fallback": "selfhst:sanctuarycue-light",
	});
}

export default Component;
