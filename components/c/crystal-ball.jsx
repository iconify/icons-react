import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ir20jbbmw.css';
import '../../css/b/bbo9-qn3f.css';
import '../../css/m/mba8suh7h.css';
import '../../css/d/dw12vyxcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ir20jbbmw wm-k"/><path class="bbo9-qn3f wm-k"/><path class="mba8suh7h wm-s"/><path class="dw12vyxcd wm-k"/>`,
		"fallback": "withicons-bauhaus:crystal-ball",
	});
}

export default Component;
