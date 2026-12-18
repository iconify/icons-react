import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyefmdbgl.css';
import '../../css/m/mupbi1png.css';
import '../../css/t/tppqcnb5n.css';
import '../../css/g/gmx7oq6qe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tyefmdbgl"/><path class="mupbi1png"/><path class="tppqcnb5n"/><path class="gmx7oq6qe"/></g>`,
		"fallback": "biskit:sticky-note",
	});
}

export default Component;
