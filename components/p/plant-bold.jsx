import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fges9cbin.css';
import '../../css/g/gl87gipcv.css';
import '../../css/b/b56j_o1ws.css';
import '../../css/t/t4f4fzkdh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="cuyn6tgcc"><path class="fges9cbin"/><path class="gl87gipcv"/><path class="b56j_o1ws"/></g><path class="t4f4fzkdh"/></g>`,
		"fallback": "fmicon:plant-bold",
	});
}

export default Component;
