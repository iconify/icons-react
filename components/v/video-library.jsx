import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wtvxg1bcv.css';
import '../../css/q/qgh5llrss.css';
import '../../css/j/jhhiegbnu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wtvxg1bcv"/><path class="qgh5llrss"/><path class="jhhiegbnu"/></g>`,
		"fallback": "kubai-line:video-library",
	});
}

export default Component;
