import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdv6q2bda.css';
import '../../css/u/ui_tkl59u.css';
import '../../css/i/i_ott48zm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="vdv6q2bda"/><circle class="ui_tkl59u"/><path class="i_ott48zm"/></g>`,
		"fallback": "nodo:avatar-stack",
	});
}

export default Component;
