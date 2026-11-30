import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/i/it88l1wbh.css';
import '../../css/w/wp75hkmty.css';
import '../../css/m/m6qm2kbuk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="it88l1wbh"/><path class="wp75hkmty"/><path class="m6qm2kbuk"/></g>`,
		"fallback": "kineticons:library-square-duotone",
	});
}

export default Component;
