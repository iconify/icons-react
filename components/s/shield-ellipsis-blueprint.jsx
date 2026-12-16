import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/c/c16lvpbmd.css';
import '../../css/y/ybg4dy4vm.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/p/p29my7dtm.css';
import '../../css/c/cw7ditbsp.css';
import '../../css/t/t2d-3xa1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="c16lvpbmd wm-deco"/><path class="wm-deco ybg4dy4vm"/><path class="rbzq4bjzv wm-deco"/><path class="p29my7dtm wm-k"/><path class="cw7ditbsp wm-a"/><path class="t2d-3xa1h wm-k"/></g>`,
		"fallback": "withicons:shield-ellipsis-blueprint",
	});
}

export default Component;
