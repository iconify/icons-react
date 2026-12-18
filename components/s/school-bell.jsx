import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xcqykxbzu.css';
import '../../css/c/cc3tkvbai.css';
import '../../css/s/se_culquy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xcqykxbzu"/><path class="cc3tkvbai"/><path class="se_culquy"/></g>`,
		"fallback": "kubai-line:school-bell",
	});
}

export default Component;
