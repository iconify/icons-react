import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/voeb42bay.css';
import '../../css/l/l7kd22bpm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="voeb42bay"/><path class="l7kd22bpm"/></g>`,
		"fallback": "kubai-line:vector-square",
	});
}

export default Component;
