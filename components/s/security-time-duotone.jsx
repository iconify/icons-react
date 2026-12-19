import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/b6m8evbog.css';
import '../../css/e/ezhewh-yo.css';
import '../../css/k/ky-fj85cl.css';
import '../../css/c/c9jcqiblh.css';
import '../../css/t/tozin7bjp.css';
import '../../css/w/whdhmbc8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="b6m8evbog"/><path class="ezhewh-yo"/><path class="ky-fj85cl"/></g><path class="c9jcqiblh"/><path class="tozin7bjp"/><path class="whdhmbc8b"/></g>`,
		"fallback": "fmicon:security-time-duotone",
	});
}

export default Component;
