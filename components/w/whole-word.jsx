import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wl-f-hbpm.css';
import '../../css/m/mind-hbwn.css';
import '../../css/h/hjgk4ab2a.css';
import '../../css/k/k3ikkcd8a.css';
import '../../css/l/l2tr5mmvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wl-f-hbpm"/><path class="mind-hbwn"/><path class="hjgk4ab2a"/><path class="k3ikkcd8a"/><path class="l2tr5mmvu"/></g>`,
		"fallback": "matita:whole-word",
	});
}

export default Component;
