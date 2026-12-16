import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o_onwfy1m.css';
import '../../css/x/x5vjq8bss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><circle class="o_onwfy1m"/><path class="x5vjq8bss"/></g>`,
		"fallback": "meteor-icons:user-xmark",
	});
}

export default Component;
