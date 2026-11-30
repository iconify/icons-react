import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d5ru48pis.css';
import '../../css/g/ggdgge_cu.css';
import '../../css/g/g0nl_3haj.css';
import '../../css/b/begdub_qw.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d5ru48pis"/><path class="ggdgge_cu"/><path class="g0nl_3haj"/><path class="begdub_qw"/></g>`,
		"fallback": "kubai-duotone:factory",
	});
}

export default Component;
