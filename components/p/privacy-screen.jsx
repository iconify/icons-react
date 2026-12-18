import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/av8y-4b1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="av8y-4b1b"/><line x1="12" x2="12" y1="16.5" y2="20.5"/><line x1="8" x2="16" y1="20.5" y2="20.5"/><line x1="5" x2="9.5" y1="13.25" y2="6.75"/><line x1="9.5" x2="14" y1="13.25" y2="6.75"/><line x1="14" x2="18.5" y1="13.25" y2="6.75"/></g>`,
		"fallback": "nodo:privacy-screen",
	});
}

export default Component;
