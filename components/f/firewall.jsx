import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifk3n455w.css';
import '../../css/e/ed0mbcc1z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ifk3n455w"/><line x1="3" x2="21" y1="16.25" y2="16.25"/><line x1="12" x2="12" y1="12" y2="16.25"/><line x1="7.5" x2="7.5" y1="16.25" y2="20.5"/><line x1="16.5" x2="16.5" y1="16.25" y2="20.5"/><path class="ed0mbcc1z"/></g>`,
		"fallback": "nodo:firewall",
	});
}

export default Component;
