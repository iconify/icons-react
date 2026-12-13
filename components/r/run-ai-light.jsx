import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/odgsxfedr.css';
import '../../css/z/zfdvc3afk.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="odgsxfedr"/><path class="zfdvc3afk"/>`,
		"fallback": "selfhst:run-ai-light",
	});
}

export default Component;
