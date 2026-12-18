import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g-9omrbch.css';
import '../../css/d/dxh3nob2y.css';
import '../../css/u/uhm5_9bjd.css';
import '../../css/r/rhhu2drao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g-9omrbch"/><circle class="dxh3nob2y"/><circle class="uhm5_9bjd"/><path class="rhhu2drao"/></g>`,
		"fallback": "nodo:person-singing",
	});
}

export default Component;
