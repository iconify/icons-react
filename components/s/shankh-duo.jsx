import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oqpnnqpwd.css';
import '../../css/b/bdu7wcc4t.css';
import '../../css/w/w9m-j3bhv.css';
import '../../css/b/b9sq96bhm.css';
import '../../css/o/orre0otpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oqpnnqpwd wm-k"/><path class="bdu7wcc4t wm-k"/><path class="w9m-j3bhv wm-k"/><path class="b9sq96bhm wm-a"/><path class="orre0otpt wm-a"/></g>`,
		"fallback": "withicons:shankh-duo",
	});
}

export default Component;
