import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rf_uzibrc.css';
import '../../css/e/eb64xpb8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="rf_uzibrc"/><path class="eb64xpb8y"/></g>`,
		"fallback": "nodo:shrug",
	});
}

export default Component;
