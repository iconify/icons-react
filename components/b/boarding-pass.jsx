import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/iha6x3afe.css';
import '../../css/c/cbwvmll3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="iha6x3afe"/><path class="cbwvmll3e"/></g>`,
		"fallback": "kubai-line:boarding-pass",
	});
}

export default Component;
