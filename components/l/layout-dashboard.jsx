import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wugtiwm7n.css';
import '../../css/q/q-5kdllgs.css';
import '../../css/x/x1ds96cbs.css';
import '../../css/n/nvq_yqb4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wugtiwm7n"/><path class="q-5kdllgs"/><path class="x1ds96cbs"/><path class="nvq_yqb4u"/></g>`,
		"fallback": "kubai-line:layout-dashboard",
	});
}

export default Component;
