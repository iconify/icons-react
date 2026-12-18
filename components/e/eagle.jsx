import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxquyyh7a.css';
import '../../css/x/xfkax_bmt.css';
import '../../css/a/as_v4u2fs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pxquyyh7a"/><circle class="xfkax_bmt"/><path class="as_v4u2fs"/></g>`,
		"fallback": "nodo:eagle",
	});
}

export default Component;
