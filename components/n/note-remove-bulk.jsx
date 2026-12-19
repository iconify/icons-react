import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fdzt86qqp.css';
import '../../css/y/y4d-2958j.css';
import '../../css/x/x7glhjbki.css';
import '../../css/g/ge_lfulnq.css';
import '../../css/e/ezvohzz3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fdzt86qqp"/><path class="y4d-2958j"/><path class="x7glhjbki"/><path class="ge_lfulnq"/><path class="ezvohzz3b"/></g>`,
		"fallback": "fmicon:note-remove-bulk",
	});
}

export default Component;
