import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/c221-se9n.css';
import '../../css/t/th0dh2unm.css';
import '../../css/n/n_p-mh3dt.css';
import '../../css/o/onuvh6bmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="c221-se9n"/><path class="th0dh2unm"/></g><path class="n_p-mh3dt"/><path class="onuvh6bmo"/></g>`,
		"fallback": "fmicon:redo-duotone",
	});
}

export default Component;
