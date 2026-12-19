import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lj26c58rn.css';
import '../../css/m/midc-0aem.css';
import '../../css/m/m-nm2gfcl.css';
import '../../css/r/rsrhfac5n.css';
import '../../css/i/ihn70_-ci.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lj26c58rn"/><path class="midc-0aem"/><path class="m-nm2gfcl"/><path class="rsrhfac5n"/><path class="ihn70_-ci"/></g>`,
		"fallback": "fmicon:gallery-slash",
	});
}

export default Component;
