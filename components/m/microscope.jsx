import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lz_rr3bry.css';
import '../../css/x/xs98nzbgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lz_rr3bry"/><path class="xs98nzbgq"/><line x1="6" x2="17.47" y1="15.5" y2="15.5"/><line x1="4.5" x2="19.5" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:microscope",
	});
}

export default Component;
