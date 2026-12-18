import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f174ew0ka.css';
import '../../css/o/oqrcvpbly.css';
import '../../css/z/ziux8lrgt.css';
import '../../css/o/oih55qsxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="f174ew0ka"/><path class="oqrcvpbly"/><path class="ziux8lrgt"/><path class="oih55qsxz"/></g>`,
		"fallback": "kubai-line:bell-dot",
	});
}

export default Component;
