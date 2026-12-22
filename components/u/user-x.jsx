import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gv14qwcnk.css';
import '../../css/e/ecwqfe6lm.css';
import '../../css/c/c4reupfti.css';
import '../../css/j/jucztcb7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="gv14qwcnk"/><path class="ecwqfe6lm"/><path class="c4reupfti"/><path class="jucztcb7q"/></g>`,
		"fallback": "matita:user-x",
	});
}

export default Component;
