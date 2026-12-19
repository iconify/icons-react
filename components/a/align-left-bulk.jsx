import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zyxg89bec.css';
import '../../css/e/ebu_nv4bq.css';
import '../../css/o/o1y_ffrca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zyxg89bec"/><path class="ebu_nv4bq"/><path class="o1y_ffrca"/></g>`,
		"fallback": "fmicon:align-left-bulk",
	});
}

export default Component;
