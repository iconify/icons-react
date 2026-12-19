import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/b/bgadcnt-d.css';
import '../../css/c/cyiy-wypo.css';
import '../../css/z/za-229b7o.css';
import '../../css/e/eia17o8tu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="fj-6xh4wb"><path class="bgadcnt-d"/><path class="cyiy-wypo"/></g><path class="za-229b7o"/><path class="eia17o8tu"/></g>`,
		"fallback": "fmicon:cloud-add-twotone",
	});
}

export default Component;
