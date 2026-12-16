import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zy8dmisas.css';
import '../../css/z/ziw749b0r.css';
import '../../css/t/t7hh2kbqw.css';
import '../../css/u/uo8mejy7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow zy8dmisas"/><path class="wm-shadow ziw749b0r"/><path class="t7hh2kbqw"/><path class="uo8mejy7p"/></g>`,
		"fallback": "withicons-brutal:water-balloon",
	});
}

export default Component;
