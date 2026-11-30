import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rrempabjq.css';
import '../../css/q/qewt6i-ty.css';
import '../../css/v/viwg7vona.css';
import '../../css/x/x53hwxb6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="rrempabjq"/><path class="qewt6i-ty"/><path class="viwg7vona"/><path class="x53hwxb6b"/></g>`,
		"fallback": "kubai-line:cloud-snow",
	});
}

export default Component;
