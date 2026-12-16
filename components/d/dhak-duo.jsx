import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c_jnbc98r.css';
import '../../css/x/x55i96ebk.css';
import '../../css/a/a812ytbxe.css';
import '../../css/v/v8c42tb5i.css';
import '../../css/a/amdjjnb6v.css';
import '../../css/p/pc1_isbjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c_jnbc98r"/><path class="x55i96ebk"/><path class="a812ytbxe"/><path class="v8c42tb5i"/><path class="amdjjnb6v wm-a"/><path class="pc1_isbjw"/></g>`,
		"fallback": "withicons:dhak-duo",
	});
}

export default Component;
