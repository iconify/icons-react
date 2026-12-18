import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/c/cpt00lb1h.css';
import '../../css/r/rcvzy86sz.css';
import '../../css/x/xb8tqqbbt.css';
import '../../css/v/v_douhbzr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="cpt00lb1h"/><path class="rcvzy86sz"/><path class="xb8tqqbbt"/></g><path class="v_douhbzr"/>`,
		"fallback": "pikaicons:eye-off-duo-solid",
	});
}

export default Component;
