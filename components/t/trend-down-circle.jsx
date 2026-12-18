import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/kgboqa7fa.css';
import '../../css/s/szx66tb_z.css';
import '../../css/s/s0wjun01w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="kgboqa7fa"/><path class="szx66tb_z"/><path class="s0wjun01w"/></g>`,
		"fallback": "biskit:trend-down-circle",
	});
}

export default Component;
