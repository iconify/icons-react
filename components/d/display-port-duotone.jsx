import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hq_be8hjj.css';
import '../../css/b/bj4rz8bto.css';
import '../../css/z/zkvryqq6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="hq_be8hjj"/><path class="bj4rz8bto"/><path class="zkvryqq6n"/></g>`,
		"fallback": "lucide-extended:display-port-duotone",
	});
}

export default Component;
