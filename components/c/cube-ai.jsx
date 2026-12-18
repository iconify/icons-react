import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/adm5quhcn.css';
import '../../css/x/xmncanb-m.css';
import '../../css/c/c_qic1b0e.css';
import '../../css/k/khuueqoit.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="adm5quhcn"/><path class="xmncanb-m"/><path class="c_qic1b0e"/><path class="khuueqoit"/><path class="rytnqh4-o"/></g>`,
		"fallback": "biskit:cube-ai",
	});
}

export default Component;
