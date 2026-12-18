import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nwmixobto.css';
import '../../css/g/gh-rkg3hr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nwmixobto"/><rect class="gh-rkg3hr"/><line x1="11" x2="15.75" y1="9" y2="9"/><line x1="11" x2="15.75" y1="15" y2="15"/><line x1="18.25" x2="18.25" y1="8" y2="16"/></g>`,
		"fallback": "nodo:dialysis",
	});
}

export default Component;
