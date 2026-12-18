import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/d/dlb7dhfln.css';
import '../../css/t/tfb-gf3jq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="dlb7dhfln"/><path class="tfb-gf3jq"/></g>`,
		"fallback": "nodo:user-circle",
	});
}

export default Component;
