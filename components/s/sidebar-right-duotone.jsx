import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/w1cvc7boz.css';
import '../../css/n/n-kjfknkw.css';
import '../../css/g/go9pwtbux.css';
import '../../css/g/gwzo1cc5g.css';
import '../../css/t/tev4dk4cr.css';
import '../../css/p/pol8c-bmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="w1cvc7boz"/><path class="n-kjfknkw"/><path class="go9pwtbux"/></g><path class="gwzo1cc5g"/><path class="tev4dk4cr"/><path class="pol8c-bmj"/></g>`,
		"fallback": "fmicon:sidebar-right-duotone",
	});
}

export default Component;
