import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xfp6d75mn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xfp6d75mn"/>`,
		"fallback": "qingicon:layout-3-blocks",
	});
}

export default Component;
