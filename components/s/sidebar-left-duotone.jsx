import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v3p8sabck.css';
import '../../css/h/hdoi367pt.css';
import '../../css/i/id_7cyl2u.css';
import '../../css/g/gwzo1cc5g.css';
import '../../css/u/unyamxbta.css';
import '../../css/q/qujgc9kyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v3p8sabck"/><path class="hdoi367pt"/><path class="id_7cyl2u"/></g><path class="gwzo1cc5g"/><path class="unyamxbta"/><path class="qujgc9kyo"/></g>`,
		"fallback": "fmicon:sidebar-left-duotone",
	});
}

export default Component;
