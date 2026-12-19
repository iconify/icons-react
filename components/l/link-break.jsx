import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gv42btbni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gv42btbni"/>`,
		"fallback": "qingicon:link-break",
	});
}

export default Component;
