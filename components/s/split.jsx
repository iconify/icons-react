import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/viao9abtn.css';
import '../../css/c/cq6-zca5l.css';
import '../../css/i/ir_w1acty.css';
import '../../css/k/k3br99b4a.css';
import '../../css/n/nr_iqvbxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="viao9abtn"/><path class="cq6-zca5l"/><path class="ir_w1acty"/><path class="k3br99b4a"/><path class="nr_iqvbxz"/></g>`,
		"fallback": "matita:split",
	});
}

export default Component;
