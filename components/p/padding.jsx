import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/z/z9wmgwy7b.css';
import '../../css/e/evwky6boe.css';
import '../../css/c/c3cpvmfqs.css';
import '../../css/x/x5y-ztd0i.css';
import '../../css/e/exvpe_b3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><rect class="z9wmgwy7b"/><circle class="evwky6boe"/><circle class="c3cpvmfqs"/><circle class="x5y-ztd0i"/><circle class="exvpe_b3r"/></g>`,
		"fallback": "nodo:padding",
	});
}

export default Component;
