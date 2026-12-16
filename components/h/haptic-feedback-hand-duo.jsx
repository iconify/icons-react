import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yqu1brxpn.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qhp1sp6pn.css';
import '../../css/a/a7jo7abhy.css';
import '../../css/n/nx_lbdb8w.css';
import '../../css/o/ohadul9-u.css';
import '../../css/g/g-j81zcwb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary yqu1brxpn"/><g class="dt0cm9dhy primary"><path class="qhp1sp6pn"/><path class="a7jo7abhy"/><path class="nx_lbdb8w"/><path class="ohadul9-u"/><path class="g-j81zcwb"/></g>`,
		"fallback": "iconaut:haptic-feedback-hand-duo",
	});
}

export default Component;
