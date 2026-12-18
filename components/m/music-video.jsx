import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/ji76vwbno.css';
import '../../css/k/keq0ufarm.css';
import '../../css/h/hl-pz2dbt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ji76vwbno"/><circle class="keq0ufarm"/><path class="hl-pz2dbt"/></g>`,
		"fallback": "nodo:music-video",
	});
}

export default Component;
