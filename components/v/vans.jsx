import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wkim3sj2z.css';
import '../../css/q/qqsfwhb6s.css';

const viewBox = {"width":443.8,"height":197.4};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wkim3sj2z"/><path class="qqsfwhb6s"/>`,
		"fallback": "thesvg-color:vans",
	});
}

export default Component;
