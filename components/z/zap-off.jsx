import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/vfsyfqz8h.css';
import '../../css/z/zkcm6ybph.css';
import '../../css/n/nqsd4gbby.css';
import '../../css/d/dlh8ambyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="vfsyfqz8h wm-shadow"/><path class="wm-shadow zkcm6ybph"/><path class="nqsd4gbby"/><path class="dlh8ambyq"/></g>`,
		"fallback": "withicons-brutal:zap-off",
	});
}

export default Component;
