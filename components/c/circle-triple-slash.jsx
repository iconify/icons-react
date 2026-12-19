import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lkgzo_xjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lkgzo_xjc"/>`,
		"fallback": "qingicon:circle-triple-slash",
	});
}

export default Component;
