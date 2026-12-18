import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ozyer880z.css';
import '../../css/d/dpblx9k-f.css';
import '../../css/e/ee6wkgw8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ozyer880z"/><line x1="5" x2="19" y1="7" y2="7"/><line x1="5" x2="19" y1="12" y2="12"/><circle class="dpblx9k-f"/><circle class="ee6wkgw8j"/><line x1="8" x2="8" y1="18.5" y2="20.5"/><line x1="16" x2="16" y1="18.5" y2="20.5"/></g>`,
		"fallback": "nodo:bus",
	});
}

export default Component;
