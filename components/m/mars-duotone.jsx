import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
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
		"content": `<g class="dt0cm9dhy"><path class="zbo-xpbkp"/><path class="btolhcbkj"/><path class="ka4qaj8fq"/><path class="zbo-xpbkp"/></g>`,
		"fallback": "kineticons:mars-duotone",
	});
}

export default Component;
