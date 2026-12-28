import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qv-252xuj.css';
import '../../css/s/svn45eblh.css';

const viewBox = {"width":1914,"height":1621};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="qv-252xuj"/><path class="svn45eblh"/></g>`,
		"fallback": "thesvg-color:gigabyte",
	});
}

export default Component;
