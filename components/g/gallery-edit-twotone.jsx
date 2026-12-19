import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s__8w9brr.css';
import '../../css/a/anbeooe_n.css';
import '../../css/z/zo0lxc0tc.css';
import '../../css/z/zhdkqnj6z.css';
import '../../css/r/r0-34wdpx.css';
import '../../css/a/aqt_srb8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s__8w9brr"/><path class="anbeooe_n"/><g class="zo0lxc0tc"><path class="zhdkqnj6z"/><path class="r0-34wdpx"/></g><path class="aqt_srb8c"/></g>`,
		"fallback": "fmicon:gallery-edit-twotone",
	});
}

export default Component;
