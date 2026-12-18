import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k9253nbut.css';
import '../../css/x/xq__5nbhn.css';
import '../../css/x/xnuzy_bfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="k9253nbut"/><rect class="xq__5nbhn"/><line x1="12.5" x2="16" y1="15.5" y2="15.5"/><path class="xnuzy_bfu"/></g>`,
		"fallback": "nodo:retro-computer",
	});
}

export default Component;
