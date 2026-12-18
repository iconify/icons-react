import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/iqirtnehu.css';
import '../../css/j/jp_sdvkdj.css';
import '../../css/w/wo4n2kbcb.css';
import '../../css/p/pn3ah3bxj.css';
import '../../css/n/no5ed0b2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="iqirtnehu"/><path class="jp_sdvkdj"/><path class="wo4n2kbcb"/><path class="pn3ah3bxj"/><path class="no5ed0b2n"/></g>`,
		"fallback": "kubai-line:slideshow",
	});
}

export default Component;
