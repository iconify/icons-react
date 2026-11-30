import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gyt0gswet.css';
import '../../css/g/gf-9rxmhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="gyt0gswet"/><path class="gf-9rxmhj"/></g>`,
		"fallback": "kubai-line:vector-polygon",
	});
}

export default Component;
