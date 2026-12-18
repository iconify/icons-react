import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rap2voard.css';
import '../../css/z/z9wouq8va.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rap2voard"/><path class="z9wouq8va"/><line x1="12" x2="11.25" y1="15" y2="18"/><line x1="15" x2="15" y1="15" y2="18.75"/><line x1="18" x2="18.75" y1="15" y2="18"/></g>`,
		"fallback": "nodo:shower",
	});
}

export default Component;
