import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-bm-6g9s.css';
import '../../css/h/hqozsacuq.css';
import '../../css/m/m4d5rvbdn.css';
import '../../css/e/e3zf3bcht.css';
import '../../css/l/l7zr2jilt.css';
import '../../css/n/n8h3tabnl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y-bm-6g9s"/><path class="hqozsacuq"/><path class="m4d5rvbdn"/><path class="e3zf3bcht"/><path class="l7zr2jilt"/><path class="n8h3tabnl"/></g>`,
		"fallback": "fmicon:directbox-default-2-broken",
	});
}

export default Component;
