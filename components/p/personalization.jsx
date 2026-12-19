import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bv7mc6bzj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bv7mc6bzj"/>`,
		"fallback": "qingicon:personalization",
	});
}

export default Component;
