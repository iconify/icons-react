import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b9dxgs5zo.css';
import '../../css/m/mskt5_b_n.css';
import '../../css/n/n1zwqtbxm.css';
import '../../css/n/nr16gbbjq.css';
import '../../css/v/vjgmrgbqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="b9dxgs5zo wm-k"/><path class="mskt5_b_n wm-k"/><path class="n1zwqtbxm wm-k"/><path class="nr16gbbjq wm-a"/><path class="vjgmrgbqg wm-a"/></g>`,
		"fallback": "withicons:kayak-duo",
	});
}

export default Component;
