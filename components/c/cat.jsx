import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l-wjw-isz.css';
import '../../css/i/iiko1ible.css';
import '../../css/c/cjzqritcy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="l-wjw-isz"/><path class="iiko1ible"/><path class="cjzqritcy"/></g>`,
		"fallback": "kubai-line:cat",
	});
}

export default Component;
