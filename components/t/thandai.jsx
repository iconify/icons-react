import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/bt1acsb7d.css';
import '../../css/t/tbsicylxw.css';
import '../../css/o/oeqctpbpt.css';
import '../../css/g/gsy--gkad.css';
import '../../css/y/ycep04bia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="bt1acsb7d wm-shadow"/><path class="tbsicylxw wm-shadow"/><path class="oeqctpbpt"/><path class="gsy--gkad"/><path class="ycep04bia"/></g>`,
		"fallback": "withicons-brutal:thandai",
	});
}

export default Component;
