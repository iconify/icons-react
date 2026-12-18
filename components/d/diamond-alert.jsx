import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l2fptdbtj.css';
import '../../css/y/y6mnraclf.css';
import '../../css/r/re4k95nsi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="l2fptdbtj"/><path class="y6mnraclf"/><path class="re4k95nsi"/></g>`,
		"fallback": "kubai-line:diamond-alert",
	});
}

export default Component;
