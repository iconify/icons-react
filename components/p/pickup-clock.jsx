import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v-ddu-1ck.css';
import '../../css/c/czb17zbdq.css';
import '../../css/g/gonlx269r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v-ddu-1ck"/><circle class="czb17zbdq"/><path class="gonlx269r"/></g>`,
		"fallback": "siunta:pickup-clock",
	});
}

export default Component;
