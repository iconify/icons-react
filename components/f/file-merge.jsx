import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/b/bre-n0bre.css';
import '../../css/n/n8x2ix9wp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="bre-n0bre"/><line x1="12" x2="12" y1="14.25" y2="18.5"/><path class="n8x2ix9wp"/></g>`,
		"fallback": "nodo:file-merge",
	});
}

export default Component;
