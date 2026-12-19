import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zs23arbpu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zs23arbpu"/>`,
		"fallback": "qingicon:square-person-simple",
	});
}

export default Component;
