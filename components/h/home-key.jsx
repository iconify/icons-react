import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dnu4vgspn.css';
import '../../css/c/cavjo7bxv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dnu4vgspn"/><circle class="cavjo7bxv"/><line x1="12" x2="12" y1="13.5" y2="21"/><line x1="12" x2="14.75" y1="16.75" y2="16.75"/><line x1="12" x2="14.25" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:home-key",
	});
}

export default Component;
