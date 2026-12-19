import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mv8tscb_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mv8tscb_v"/>`,
		"fallback": "qingicon:file-zip",
	});
}

export default Component;
