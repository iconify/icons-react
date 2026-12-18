import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lu0oiccpb.css';
import '../../css/g/g_7acsbha.css';
import '../../css/n/n_dhjnb2g.css';
import '../../css/n/namedcckn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lu0oiccpb"/><circle class="g_7acsbha"/><circle class="n_dhjnb2g"/><circle class="namedcckn"/></g>`,
		"fallback": "nodo:bass-clef",
	});
}

export default Component;
