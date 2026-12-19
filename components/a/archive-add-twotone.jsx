import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/u/u04-kfb0b.css';
import '../../css/a/ax-czneff.css';
import '../../css/f/f_lg2lbcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="fj-6xh4wb"><path class="u04-kfb0b"/><path class="ax-czneff"/></g><path class="f_lg2lbcd"/></g>`,
		"fallback": "fmicon:archive-add-twotone",
	});
}

export default Component;
