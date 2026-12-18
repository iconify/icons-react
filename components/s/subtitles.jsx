import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy28wzbkg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gy28wzbkg"/><line x1="6" x2="8" y1="12" y2="12"/><line x1="11.5" x2="18" y1="12" y2="12"/><line x1="6" x2="12.5" y1="15.5" y2="15.5"/><line x1="16" x2="18" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:subtitles",
	});
}

export default Component;
