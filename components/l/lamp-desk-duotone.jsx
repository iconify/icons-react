import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jc24m-90g.css';
import '../../css/i/icnt8zbdv.css';
import '../../css/i/in1kdlb-p.css';
import '../../css/b/b4ur2pb2v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jc24m-90g"/><path class="icnt8zbdv"/><path class="jc24m-90g"/><path class="in1kdlb-p"/><path class="icnt8zbdv"/><path class="b4ur2pb2v"/></g>`,
		"fallback": "kineticons:lamp-desk-duotone",
	});
}

export default Component;
