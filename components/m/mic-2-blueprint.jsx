import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/y/yn9ttacqq.css';
import '../../css/c/cz19dhuzs.css';
import '../../css/a/aok9cl56j.css';
import '../../css/u/uq15oihif.css';
import '../../css/f/frka6km4d.css';
import '../../css/j/j73o9ccbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco yn9ttacqq"/><path class="cz19dhuzs wm-deco"/><path class="aok9cl56j wm-deco"/><path class="uq15oihif wm-k"/><path class="frka6km4d wm-a"/><path class="j73o9ccbl wm-a"/></g>`,
		"fallback": "withicons:mic-2-blueprint",
	});
}

export default Component;
