import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qxm1hldmd.css';
import '../../css/i/irzr7pblm.css';
import '../../css/m/m10ogw7nc.css';
import '../../css/g/g7me8du6j.css';
import '../../css/z/zvp8orrwy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="qxm1hldmd wm-shadow"/><path class="irzr7pblm wm-shadow"/><path class="m10ogw7nc"/><path class="g7me8du6j"/><path class="zvp8orrwy"/></g>`,
		"fallback": "withicons-brutal:tablet-smartphone",
	});
}

export default Component;
