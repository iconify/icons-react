import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/u-mxp05lc.css';
import '../../css/j/jr9dv7ide.css';
import '../../css/g/gqqv8z1uy.css';
import '../../css/e/e00ggccpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="u-mxp05lc"/><path class="jr9dv7ide"/><path class="gqqv8z1uy"/><path class="e00ggccpe"/></g>`,
		"fallback": "matita:wine",
	});
}

export default Component;
