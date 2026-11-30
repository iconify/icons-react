import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/h/hwf573-1v.css';
import '../../css/z/zix66fb7i.css';
import '../../css/w/w1lpoccej.css';
import '../../css/q/qrx12abwd.css';
import '../../css/e/e-3fufbxq.css';
import '../../css/c/cukfqmirb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="hwf573-1v"/><path class="zix66fb7i"/><path class="w1lpoccej"/><path class="qrx12abwd"/><path class="e-3fufbxq"/><path class="cukfqmirb"/></g>`,
		"fallback": "kineticons:git-pull-request-create-arrow-duotone",
	});
}

export default Component;
