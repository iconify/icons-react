import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hplwf0ofs.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/d/dtokaqfhl.css';
import '../../css/d/det241qwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="hplwf0ofs"/><g class="n52mgrb1s"><path class="dtokaqfhl"/><path class="det241qwk"/></g></g>`,
		"fallback": "fmicon:target-twotone",
	});
}

export default Component;
