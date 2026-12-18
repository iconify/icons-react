import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/aep1ik94d.css';
import '../../css/z/zpxokybjy.css';
import '../../css/x/xja4v1ths.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="aep1ik94d"/><path class="zpxokybjy"/><path class="xja4v1ths"/></g>`,
		"fallback": "kubai-line:door",
	});
}

export default Component;
