import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nvrmgcb8c.css';
import '../../css/k/ke5zxfrih.css';
import '../../css/q/q8b16y41a.css';
import '../../css/f/faahhjj-n.css';
import '../../css/p/pkhh1bbtr.css';
import '../../css/p/pesb89b7i.css';
import '../../css/l/lpvgtmbts.css';
import '../../css/a/aig6su53a.css';
import '../../css/q/q9cb5eypx.css';
import '../../css/z/zt6emqb5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nvrmgcb8c"/><path class="ke5zxfrih"/><path class="q8b16y41a"/><path class="faahhjj-n"/><path class="pkhh1bbtr"/><path class="pesb89b7i"/><path class="lpvgtmbts"/><path class="aig6su53a"/><path class="q9cb5eypx"/><path class="zt6emqb5k"/></g>`,
		"fallback": "kineticons:gavel-duotone",
	});
}

export default Component;
