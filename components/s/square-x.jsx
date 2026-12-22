import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/opj1n_lpv.css';
import '../../css/e/ezwyuocse.css';
import '../../css/j/jlnf-abbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="opj1n_lpv"/><path class="ezwyuocse"/><path class="jlnf-abbz"/></g>`,
		"fallback": "matita:square-x",
	});
}

export default Component;
