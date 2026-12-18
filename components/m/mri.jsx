import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lh927c4ae.css';
import '../../css/c/cg7-prfop.css';
import '../../css/d/dolew7b0o.css';
import '../../css/q/q3eo6wbms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="lh927c4ae"/><path class="cg7-prfop"/><rect class="dolew7b0o"/><path class="q3eo6wbms"/></g>`,
		"fallback": "nodo:mri",
	});
}

export default Component;
