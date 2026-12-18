import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ioz5ohwaj.css';
import '../../css/f/f6vzlwb3m.css';
import '../../css/b/buj3hz-6e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ioz5ohwaj"/><circle class="f6vzlwb3m"/><circle class="buj3hz-6e"/></g>`,
		"fallback": "nodo:gears",
	});
}

export default Component;
