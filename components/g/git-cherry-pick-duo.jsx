import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f-tv_ybrf.css';
import '../../css/d/de6wxqb4h.css';
import '../../css/n/nveef476r.css';
import '../../css/g/glh-2mffq.css';
import '../../css/q/qlxs5mb4b.css';
import '../../css/k/kin_ufb_k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f-tv_ybrf wm-k"/><path class="de6wxqb4h wm-a"/><path class="nveef476r wm-s"/><path class="glh-2mffq wm-k"/><path class="qlxs5mb4b wm-a"/><path class="kin_ufb_k wm-s"/></g>`,
		"fallback": "withicons:git-cherry-pick-duo",
	});
}

export default Component;
