import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/jhk6ymbim.css';
import '../../css/z/zv0zmwbgo.css';
import '../../css/j/jx4my9g3j.css';
import '../../css/n/nijjrfpcs.css';
import '../../css/a/ai2jz-ace.css';
import '../../css/a/ai96a9brp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="jhk6ymbim"/><path class="zv0zmwbgo"/></g><path class="jx4my9g3j"/><path class="nijjrfpcs"/><path class="ai2jz-ace"/><path class="ai96a9brp"/></g>`,
		"fallback": "fmicon:microphone-duotone",
	});
}

export default Component;
