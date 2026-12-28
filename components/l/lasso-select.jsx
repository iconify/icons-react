import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/am01-bzcc.css';
import '../../css/p/p12ebw2el.css';
import '../../css/l/l5-8ubbtu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="am01-bzcc"/><circle class="p12ebw2el"/><path class="l5-8ubbtu"/></g>`,
		"fallback": "lucide:lasso-select",
	});
}

export default Component;
