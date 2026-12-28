import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/d/dbwss0bxe.css';
import '../../css/i/ijjwzr3nz.css';
import '../../css/j/jqlo8r4sl.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="dbwss0bxe"/><path class="ijjwzr3nz"/><path class="jqlo8r4sl"/></g>`,
		"fallback": "flag:gn-4x3",
	});
}

export default Component;
