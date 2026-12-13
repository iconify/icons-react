import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qiiu0v6sb.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qiiu0v6sb"/>`,
		"fallback": "devicon-plain:jellyfin",
	});
}

export default Component;
