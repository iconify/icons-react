import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/a15s88cuo.css';
import '../../css/b/bk2t8ho_j.css';
import '../../css/p/pe_14lbbj.css';
import '../../css/u/ua7oty4es.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="a15s88cuo"/><path class="bk2t8ho_j"/></g><path class="pe_14lbbj"/><path class="ua7oty4es"/></g>`,
		"fallback": "fmicon:graph-duotone",
	});
}

export default Component;
