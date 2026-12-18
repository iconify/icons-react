import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qxgb_dxvh.css';
import '../../css/g/gzjvl8xas.css';
import '../../css/n/nvdcf0o7d.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qxgb_dxvh"/><path class="gzjvl8xas"/><path class="nvdcf0o7d"/><path class="rytnqh4-o"/></g>`,
		"fallback": "biskit:text-ai",
	});
}

export default Component;
