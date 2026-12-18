import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bgr-qq4ja.css';
import '../../css/u/urv2imbam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="bgr-qq4ja"/><path class="urv2imbam"/><line x1="9.75" x2="9.75" y1="16" y2="17.75"/><line x1="14.25" x2="14.25" y1="16" y2="17.75"/><line x1="3.5" x2="4.38" y1="21" y2="16.75"/><line x1="4.9" x2="5.6" y1="14.2" y2="10.8"/><line x1="6.13" x2="6.65" y1="8.25" y2="5.7"/><line x1="20.5" x2="19.62" y1="21" y2="16.75"/><line x1="19.1" x2="18.4" y1="14.2" y2="10.8"/><line x1="17.87" x2="17.35" y1="8.25" y2="5.7"/></g>`,
		"fallback": "nodo:lane-assist",
	});
}

export default Component;
