import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nqytibb1o.css';
import '../../css/d/d0sh4wx9s.css';
import '../../css/v/vzzb8kbps.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="nqytibb1o"/><path class="d0sh4wx9s"/><path class="vzzb8kbps"/></g>`,
		"fallback": "kubai-line:person-waving",
	});
}

export default Component;
