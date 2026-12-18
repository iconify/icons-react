import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l8gdylrlk.css';
import '../../css/i/ihhutneuq.css';
import '../../css/y/yh_1dbe4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l8gdylrlk"/><path class="ihhutneuq"/><path class="yh_1dbe4o"/></g>`,
		"fallback": "kubai-line:mouse-pointer-ban",
	});
}

export default Component;
