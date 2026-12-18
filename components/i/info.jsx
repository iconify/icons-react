import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xxuwh5b6a.css';
import '../../css/c/cqyu0tlbb.css';
import '../../css/m/mb_stuxbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xxuwh5b6a"/><path class="cqyu0tlbb"/><path class="mb_stuxbs"/></g>`,
		"fallback": "kubai-line:info",
	});
}

export default Component;
