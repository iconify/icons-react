import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xj89fg-ll.css';
import '../../css/a/aiktpkdyu.css';
import '../../css/e/e5pewabxf.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xj89fg-ll"/><path class="aiktpkdyu"/><path class="e5pewabxf"/>`,
		"fallback": "devicon:cohere",
	});
}

export default Component;
