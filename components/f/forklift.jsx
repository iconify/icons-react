import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/dy0po9beg.css';
import '../../css/k/kdvfkccwu.css';
import '../../css/o/ob00t-nbl.css';
import '../../css/d/de8z2swrq.css';
import '../../css/y/y29237b8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="dy0po9beg wm-shadow"/><path class="kdvfkccwu wm-shadow"/><path class="ob00t-nbl"/><path class="de8z2swrq"/><path class="y29237b8a"/></g>`,
		"fallback": "withicons-brutal:forklift",
	});
}

export default Component;
