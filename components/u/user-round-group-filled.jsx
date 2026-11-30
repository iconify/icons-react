import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/si7x7_bzr.css';
import '../../css/m/mr7jumbnb.css';
import '../../css/x/xk_lgxb7i.css';
import '../../css/g/gbfl5jb3b.css';
import '../../css/k/kz0z8qb3i.css';
import '../../css/m/m11dumg8e.css';
import '../../css/q/q8flbcc1f.css';
import '../../css/d/dl_jz56vm.css';
import '../../css/l/lv-t5603l.css';
import '../../css/c/c5j0spjcl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="si7x7_bzr"/><path class="mr7jumbnb"/><path class="xk_lgxb7i"/><path class="gbfl5jb3b"/><path class="kz0z8qb3i"/><path class="m11dumg8e"/><path class="q8flbcc1f"/><path class="dl_jz56vm"/><path class="lv-t5603l"/><path class="c5j0spjcl"/></g>`,
		"fallback": "kineticons:user-round-group-filled",
	});
}

export default Component;
