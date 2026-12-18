import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/czlvdm7zb.css';
import '../../css/a/auxo3krdq.css';
import '../../css/h/hrfsrbcrz.css';
import '../../css/t/t_2db9b1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="czlvdm7zb"/><rect class="auxo3krdq"/><rect class="hrfsrbcrz"/><rect class="t_2db9b1w"/><line x1="9" x2="15" y1="6" y2="6"/><line x1="9" x2="15" y1="18" y2="18"/><line x1="6" x2="6" y1="9" y2="15"/><line x1="18" x2="18" y1="9" y2="15"/></g>`,
		"fallback": "nodo:microservices",
	});
}

export default Component;
