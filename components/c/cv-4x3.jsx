import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/womnkwc8d.css';
import '../../css/e/ee3n-ybbc.css';
import '../../css/a/acicsl2rh.css';
import '../../css/d/d20s0p7uf.css';
import '../../css/r/rmhngxw5i.css';
import '../../css/l/l6ucw1zma.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="womnkwc8d"/><path class="ee3n-ybbc"/><path class="acicsl2rh"/><path class="d20s0p7uf"/><path class="rmhngxw5i"/><path class="l6ucw1zma"/>`,
		"fallback": "flag:cv-4x3",
	});
}

export default Component;
