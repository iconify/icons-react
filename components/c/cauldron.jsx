import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ivt6-ilbn.css';
import '../../css/r/rffrptalk.css';
import '../../css/g/gfgtugazh.css';
import '../../css/d/d0k9ylbon.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ivt6-ilbn"/><path class="rffrptalk"/><circle class="gfgtugazh"/><circle class="d0k9ylbon"/></g>`,
		"fallback": "nodo:cauldron",
	});
}

export default Component;
