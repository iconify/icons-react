import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gldh0u24r.css';
import '../../css/b/b7l3mub2f.css';
import '../../css/l/lpvyr-bgt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gldh0u24r"/><path class="b7l3mub2f"/><path class="lpvyr-bgt"/></g>`,
		"fallback": "fmicon:security-user-twotone",
	});
}

export default Component;
