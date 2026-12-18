import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uvea1gb7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="20" y1="5.5" y2="5.5"/><line x1="11" x2="20" y1="10" y2="10"/><line x1="11" x2="20" y1="14" y2="14"/><line x1="4" x2="20" y1="18.5" y2="18.5"/><path class="uvea1gb7z"/></g>`,
		"fallback": "nodo:outdent",
	});
}

export default Component;
