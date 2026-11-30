import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/is2un0uoo.css';
import '../../css/a/amyql1ajd.css';
import '../../css/p/p26ix-97e.css';
import '../../css/z/zyz36ibdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="is2un0uoo"/><path class="amyql1ajd"/><path class="p26ix-97e"/><path class="zyz36ibdg"/></g>`,
		"fallback": "kubai-line:shopping-cart-check",
	});
}

export default Component;
