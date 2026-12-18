import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/netzyftyo.css';
import '../../css/z/ze_2o-vxp.css';
import '../../css/l/laumppkbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="netzyftyo"/><path class="ze_2o-vxp"/><path class="laumppkbd"/></g>`,
		"fallback": "nodo:fireplace",
	});
}

export default Component;
