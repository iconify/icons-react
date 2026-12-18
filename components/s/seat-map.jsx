import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vkdl8e26n.css';
import '../../css/g/g7gqr4b0h.css';
import '../../css/f/fjey5pzfe.css';
import '../../css/p/pefb_hs-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vkdl8e26n"/><line x1="3.5" x2="9.5" y1="10.5" y2="10.5"/><path class="g7gqr4b0h"/><line x1="14.5" x2="20.5" y1="10.5" y2="10.5"/><path class="fjey5pzfe"/><line x1="3.5" x2="9.5" y1="20.5" y2="20.5"/><path class="pefb_hs-t"/><line x1="14.5" x2="20.5" y1="20.5" y2="20.5"/><line x1="12" x2="12" y1="4.5" y2="6.5"/><line x1="12" x2="12" y1="11" y2="13"/><line x1="12" x2="12" y1="17.5" y2="19.5"/></g>`,
		"fallback": "nodo:seat-map",
	});
}

export default Component;
