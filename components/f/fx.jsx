import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qt-a25bin.css';
import '../../css/y/y1fl47bxx.css';

const viewBox = {"width":180,"height":180};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><rect class="qt-a25bin"/><path class="y1fl47bxx"/></g>`,
		"fallback": "thesvg-color:fx",
	});
}

export default Component;
