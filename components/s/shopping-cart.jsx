import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vvep2ciza.css';
import '../../css/s/sos94ubya.css';
import '../../css/w/wu65xvbhm.css';
import '../../css/a/a6n5bccha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vvep2ciza"/><path class="sos94ubya"/><path class="wu65xvbhm"/><path class="a6n5bccha"/></g>`,
		"fallback": "kubai-line:shopping-cart",
	});
}

export default Component;
