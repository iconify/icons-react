import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ck8eiww7m.css';
import '../../css/z/zbo-xpbkp.css';
import '../../css/b/btolhcbkj.css';
import '../../css/k/ka4qaj8fq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ck8eiww7m"/><path class="zbo-xpbkp"/><path class="btolhcbkj"/><path class="ka4qaj8fq"/></g>`,
		"fallback": "kineticons:mars-filled",
	});
}

export default Component;
