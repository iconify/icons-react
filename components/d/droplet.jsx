import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qvux2ru8s.css';
import '../../css/t/tyldiqsoc.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="qvux2ru8s"/><path class="tyldiqsoc"/></g>`,
		"fallback": "kubai-duotone:droplet",
	});
}

export default Component;
