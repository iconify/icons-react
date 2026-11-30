import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/ghaje4bxc.css';
import '../../css/y/ym4fqw62c.css';
import '../../css/o/ougtkebkh.css';
import '../../css/a/aksbol4aw.css';
import '../../css/e/etipas-ki.css';
import '../../css/j/jftyd1lgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ghaje4bxc"/><path class="ym4fqw62c"/><path class="ougtkebkh"/><path class="aksbol4aw"/><path class="etipas-ki"/><path class="jftyd1lgo"/></g>`,
		"fallback": "kineticons:goal-duotone",
	});
}

export default Component;
