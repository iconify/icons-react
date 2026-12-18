import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sox2w3_jb.css';
import '../../css/a/ap4ij9ucy.css';
import '../../css/t/tkli2jbqw.css';
import '../../css/d/d3c-mzbhq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="sox2w3_jb"/><path class="ap4ij9ucy"/><line x1="15" x2="18.5" y1="8.25" y2="8.25"/><circle class="tkli2jbqw"/><circle class="d3c-mzbhq"/></g>`,
		"fallback": "nodo:bowling",
	});
}

export default Component;
