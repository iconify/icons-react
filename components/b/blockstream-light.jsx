import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/u3t7gh2cg.css';
import '../../css/l/lp8n5f0mi.css';

const viewBox = {"width":209,"height":209};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="u3t7gh2cg"/><path class="lp8n5f0mi"/></g>`,
		"fallback": "thesvg-color:blockstream-light",
	});
}

export default Component;
