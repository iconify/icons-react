import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/z/zh9as8mxv.css';
import '../../css/x/xcabg1bte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="zh9as8mxv"/><path class="xcabg1bte"/></g>`,
		"fallback": "biskit:user-2",
	});
}

export default Component;
