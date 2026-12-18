import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/os89zhb7i.css';
import '../../css/g/g018p5b2z.css';
import '../../css/m/mdfw68jds.css';
import '../../css/t/tkth_ueja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="os89zhb7i"/><path class="g018p5b2z"/><path class="mdfw68jds"/><path class="tkth_ueja"/></g>`,
		"fallback": "biskit:app-grid-2",
	});
}

export default Component;
