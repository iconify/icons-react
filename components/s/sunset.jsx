import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/ho94i2mwx.css';
import '../../css/u/uis68bc9l.css';
import '../../css/d/ditq9ttbq.css';
import '../../css/a/acuhp7rfu.css';
import '../../css/v/vjpbjl1sz.css';
import '../../css/c/czeiw6b4w.css';
import '../../css/m/m8n_3d3oq.css';
import '../../css/t/ttdzq2bqe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ho94i2mwx"/><path class="uis68bc9l"/><path class="ditq9ttbq"/><path class="acuhp7rfu"/><path class="vjpbjl1sz"/><path class="czeiw6b4w"/><path class="m8n_3d3oq"/><path class="ttdzq2bqe"/></g>`,
		"fallback": "kineticons:sunset",
	});
}

export default Component;
