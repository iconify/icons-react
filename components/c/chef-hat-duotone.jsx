import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nh-9zpplr.css';
import '../../css/i/ig8k5lhpw.css';
import '../../css/j/jpx2l1bgx.css';
import '../../css/n/nl66y9men.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nh-9zpplr"/><path class="ig8k5lhpw"/><path class="jpx2l1bgx"/><path class="nh-9zpplr"/><path class="nl66y9men"/></g>`,
		"fallback": "kineticons:chef-hat-duotone",
	});
}

export default Component;
