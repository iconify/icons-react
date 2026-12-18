import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yojvswoyv.css';
import '../../css/a/akrosxbtk.css';
import '../../css/z/za9xjfbjl.css';
import '../../css/v/vffu-dm_q.css';
import '../../css/f/fw4u-t_dg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="yojvswoyv"/><path class="akrosxbtk"/><rect class="za9xjfbjl"/><rect class="vffu-dm_q"/><rect class="fw4u-t_dg"/></g>`,
		"fallback": "nodo:cinema",
	});
}

export default Component;
