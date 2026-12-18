import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kg8j9c6pb.css';
import '../../css/n/n8dkjrb3f.css';
import '../../css/s/s_07isbrg.css';
import '../../css/k/kqlz0_bxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kg8j9c6pb"/><path class="n8dkjrb3f"/><circle class="s_07isbrg"/><path class="kqlz0_bxp"/></g>`,
		"fallback": "nodo:leopard",
	});
}

export default Component;
