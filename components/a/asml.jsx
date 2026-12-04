import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xf-d8mbgt.css';
import '../../css/h/hfez4aczj.css';

const viewBox = {"width":1065,"height":300};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xf-d8mbgt"/><path class="hfez4aczj"/>`,
		"fallback": "thesvg-color:asml",
	});
}

export default Component;
