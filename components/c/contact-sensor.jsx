import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j0bm_sb5j.css';
import '../../css/s/s8z1fgbjp.css';
import '../../css/l/l4tzb76qf.css';
import '../../css/j/jbbikeq3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="j0bm_sb5j"/><rect class="s8z1fgbjp"/><circle class="l4tzb76qf"/><path class="jbbikeq3h"/></g>`,
		"fallback": "nodo:contact-sensor",
	});
}

export default Component;
