import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ob6htk56b.css';
import '../../css/a/aj72ruwua.css';
import '../../css/v/v8_eyvo5v.css';
import '../../css/g/ge_lfulnq.css';
import '../../css/e/ezvohzz3b.css';
import '../../css/x/x7glhjbki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ob6htk56b"/><path class="aj72ruwua"/><path class="v8_eyvo5v"/><path class="ge_lfulnq"/><path class="ezvohzz3b"/><path class="x7glhjbki"/></g>`,
		"fallback": "fmicon:stickynote-bulk",
	});
}

export default Component;
