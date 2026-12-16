import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gt4o48b6b.css';
import '../../css/u/ubo1e8jgj.css';
import '../../css/n/nfodp1igr.css';
import '../../css/n/n_ovinbfh.css';
import '../../css/a/avin-xy2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gt4o48b6b wm-shadow"/><path class="ubo1e8jgj wm-k"/><path class="nfodp1igr wm-k"/><path class="n_ovinbfh wm-a"/><path class="avin-xy2h wm-a"/>`,
		"fallback": "withicons-pastel:list-collapse",
	});
}

export default Component;
