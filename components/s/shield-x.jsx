import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f2h-y9lrm.css';
import '../../css/q/qdomww8yt.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="f2h-y9lrm"/><path class="qdomww8yt"/></g>`,
		"fallback": "kubai-duotone:shield-x",
	});
}

export default Component;
