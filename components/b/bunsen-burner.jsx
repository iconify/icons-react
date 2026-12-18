import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h1le-4byf.css';
import '../../css/s/s4cgx5bxq.css';
import '../../css/e/epu080jrp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h1le-4byf"/><path class="s4cgx5bxq"/><path class="epu080jrp"/></g>`,
		"fallback": "kubai-line:bunsen-burner",
	});
}

export default Component;
