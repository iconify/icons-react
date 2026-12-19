import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zgg06_bcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zgg06_bcp"/>`,
		"fallback": "qingicon:maas",
	});
}

export default Component;
