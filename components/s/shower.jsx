import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t2adjnb_f.css';
import '../../css/e/ephfu35mi.css';
import '../../css/l/lyblt1wws.css';
import '../../css/s/s8_imqbfv.css';
import '../../css/r/rmkum1-yh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="t2adjnb_f"/><path class="ephfu35mi"/><path class="lyblt1wws"/><path class="s8_imqbfv"/><path class="rmkum1-yh"/></g>`,
		"fallback": "kubai-line:shower",
	});
}

export default Component;
