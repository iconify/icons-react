import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kmymdibie.css';
import '../../css/i/inqtsh0ab.css';
import '../../css/l/lu09xt61a.css';
import '../../css/b/bry46ccna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="kmymdibie"/><path class="inqtsh0ab"/><circle class="lu09xt61a"/><path class="bry46ccna"/></g>`,
		"fallback": "nodo:person-dancing",
	});
}

export default Component;
