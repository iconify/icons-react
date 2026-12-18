import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ons53cb4g.css';
import '../../css/l/ld4tp2b8a.css';
import '../../css/r/r2p-q3bzd.css';
import '../../css/r/r2gc5ve2f.css';
import '../../css/j/jj4abibme.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ons53cb4g"/><path class="ld4tp2b8a"/><path class="r2p-q3bzd"/><circle class="r2gc5ve2f"/><circle class="jj4abibme"/></g>`,
		"fallback": "nodo:solar-system",
	});
}

export default Component;
