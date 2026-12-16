import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zukm31azp.css';
import '../../css/h/hz6tcubhk.css';
import '../../css/i/iz4_h355c.css';
import '../../css/u/uw4_77bkt.css';
import '../../css/j/jc_eh3bdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wm-k zukm31azp"/><path class="hz6tcubhk wm-a"/><path class="iz4_h355c"/><circle class="uw4_77bkt wm-k"/><circle class="jc_eh3bdy wm-k"/></g>`,
		"fallback": "withicons:stroller",
	});
}

export default Component;
