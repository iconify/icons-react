import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4iza-btn.css';
import '../../css/k/ka8o7eohp.css';
import '../../css/e/efyougp5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u4iza-btn"/><rect class="ka8o7eohp"/><path class="efyougp5y"/></g>`,
		"fallback": "siunta:printer-label",
	});
}

export default Component;
