import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yzs76mhdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yzs76mhdq"/>`,
		"fallback": "qingicon:robot",
	});
}

export default Component;
