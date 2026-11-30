import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n77bxdbzo.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/w/wsrzx3bfp.css';
import '../../css/q/qd-o-j-xs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n77bxdbzo"/><path class="yisdr-bxs"/><path class="wsrzx3bfp"/><path class="qd-o-j-xs"/></g>`,
		"fallback": "kubai-line:database-zap",
	});
}

export default Component;
